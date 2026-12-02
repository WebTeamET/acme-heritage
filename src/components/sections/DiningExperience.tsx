import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Container, Heading, Parallax, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function DiningExperience({ sectionId, ...block }: BlockProps<'diningExperience'>) {
  const {
    baseImage,
    baseImageMobile,
    overlayImage,
    overlayImageMobile,
    heading,
    description,
    cta,
  } = block
  const base = resolveMedia(baseImage)
  const baseMobile = resolveMedia(baseImageMobile) ?? base
  const overlay = resolveMedia(overlayImage)
  const overlayMobile = resolveMedia(overlayImageMobile) ?? overlay
  const href = cta?.label ? resolveHref(cta) : null

  if (!base || !overlay) return null

  return (
    <Section autoId={sectionId} className={cn('dining-experience-section')} styling={block}>
      <Container variant="lg">
        <div className={cn('dining-experience-layout')}>
          <div className={cn('dining-experience-cluster')}>
            <Parallax className={cn('dining-experience-base')} speed={15}>
              <Image
                alt={base.alt}
                className={cn('dining-experience-base-image', 'max-1023:hidden')}
                fill
                sizes="215px"
                src={base.url ?? ''}
                unoptimized
              />
              {baseMobile && (
                <Image
                  alt={baseMobile.alt}
                  className={cn('dining-experience-base-image', '1023:hidden')}
                  fill
                  sizes="215px"
                  src={baseMobile.url ?? ''}
                  unoptimized
                />
              )}
            </Parallax>

            <Parallax className={cn('dining-experience-overlay')} speed={-25}>
              <Image
                alt={overlay.alt}
                className={cn('dining-experience-overlay-image', 'max-1023:hidden')}
                fill
                sizes="145px"
                src={overlay.url ?? ''}
                unoptimized
              />
              {overlayMobile && (
                <Image
                  alt={overlayMobile.alt}
                  className={cn('dining-experience-overlay-image', '1023:hidden')}
                  fill
                  sizes="145px"
                  src={overlayMobile.url ?? ''}
                  unoptimized
                />
              )}
            </Parallax>
          </div>

          <div className={cn('dining-experience-content')}>
            <Heading level={2}>{heading}</Heading>

            {description && (
              <Prose className={cn('992:mt-19 mt-24')} color="brand">
                {description}
              </Prose>
            )}

            {href && (
              <Button
                aria-label={`${cta.label} — ${heading}`}
                as="a"
                className={cn('dining-experience-cta 992:mt-32 mt-24')}
                color="brand"
                href={href}
                variant="outlined"
                {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {cta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
