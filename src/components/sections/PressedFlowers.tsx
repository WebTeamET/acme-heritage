'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'

/** A following section carrying this class is never overlapped (see `updateOverlap`). */
const NO_OVERLAP_CLASS = 'enquiry-form-section'

export function PressedFlowers({ sectionId, ...block }: BlockProps<'pressedFlowers'>) {
  const { heading, description, actions } = block
  const headingLines = heading.split('\n').filter(Boolean)
  const sectionRef = useRef<HTMLElement>(null)
  const {
    id,
    className: sectionClassName,
    css,
  } = buildSectionStyling('pressed-flowers-section max-1024:!pb-60 !p-0', block, sectionId)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateOverlap = () => {
      if (window.innerWidth < 992) {
        section.style.marginBottom = ''
        return
      }

      const nextSection = section.nextElementSibling

      // The overlap pulls whatever follows up underneath the flowers — intended for the site
      // footer. A section that has to stay fully readable must opt out, or it is covered exactly:
      // on the Coming Soon page this block sits directly above the enquiry band and hid all
      // 1521px of it (the negative margin equals the next sibling's height, so the band vanished
      // completely rather than partially).
      if (nextSection?.classList.contains(NO_OVERLAP_CLASS)) {
        section.style.marginBottom = ''
        return
      }

      const nextHeight = nextSection ? nextSection.getBoundingClientRect().height : 0
      const height = Math.max(window.innerHeight, nextHeight)
      section.style.marginBottom = height > 0 ? `-${height}px` : ''
    }

    updateOverlap()

    const resizeObserver = new ResizeObserver(updateOverlap)
    if (section.nextElementSibling) resizeObserver.observe(section.nextElementSibling)
    window.addEventListener('resize', updateOverlap)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateOverlap)
    }
  }, [])

  return (
    <section ref={sectionRef} id={id} className={sectionClassName}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div className={cn('pressed-flowers-media')}>
        <Image
          alt=""
          aria-hidden="true"
          className={cn('pressed-flowers-image m-0')}
          height={834}
          src="/assets/decorative/pressed-flowers.png"
          width={1440}
          unoptimized
        />
      </div>

      <Container className={cn('pressed-flowers-card-area')}>
        <div className={cn('pressed-flowers-card')}>
          <Stack align="center" gap={62} mobileGap={32}>
            <Heading className={cn('pressed-flowers-card-heading pb-4')} level={3}>
              {headingLines.map((line, index) => (
                <span className={cn('pressed-flowers-card-heading-line')} key={`${line}-${index}`}>
                  {line}
                </span>
              ))}
            </Heading>

            {description && (
              <Prose
                className={cn(
                  'pressed-flowers-card-text font-accent text-14 !max-w-285 leading-20',
                )}
                color="brand"
              >
                {description}
              </Prose>
            )}

            {actions && actions.length > 0 && (
              <Stack align="center" direction="row" gap={40} mobileGap={24}>
                {actions.map((action, index) => (
                  <CMSButton color="brand" data={action} key={action.id ?? index} />
                ))}
              </Stack>
            )}
          </Stack>
        </div>

        <div aria-hidden="true" className={cn('pressed-flowers-runway')} />
        <div aria-hidden="true" className={cn('pressed-flowers-media-runway')} />
      </Container>
    </section>
  )
}
