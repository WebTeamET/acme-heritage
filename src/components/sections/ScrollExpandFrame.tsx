'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { LazyMotion, domAnimation, m, useScroll, useTransform } from 'motion/react'

import { CMSButton } from '@/components/CMSLink'
import { Heading, Prose, Stack } from '@/components/ui'
import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'

const IMAGE_DEFAULT_WIDTH = 237
const IMAGE_DEFAULT_HEIGHT = 226
const SCROLL_RUNWAY_VH = 200
const COPY_FADE_END = 0.4

export function ScrollExpandFrame({ sectionId, ...block }: BlockProps<'scrollExpandFrame'>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [win, setWin] = useState({ w: 1440, h: 900 })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    function handleResize() {
      setWin({ w: window.innerWidth, h: window.innerHeight })
      setIsMobile(window.innerWidth < 992)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const expandImage = block.expandImage ?? true
  const desktop = resolveMedia(block.image)
  const mobile = resolveMedia(block.imageMobile) ?? desktop

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const imgW = useTransform(scrollYProgress, [0, 1], [IMAGE_DEFAULT_WIDTH, win.w])
  const imgH = useTransform(scrollYProgress, [0, 1], [IMAGE_DEFAULT_HEIGHT, win.h])
  const copyOpacity = useTransform(scrollYProgress, [0, COPY_FADE_END], [1, 0])

  const canExpand = expandImage && !isMobile

  const { id, className, css } = buildSectionStyling('scroll-expand-frame-section', block, sectionId)

  if (!desktop) return null

  return (
    <LazyMotion features={domAnimation}>
      <div className={className} id={id}>
        {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
        <div
          className="scroll-expand-frame-container"
          ref={containerRef}
          style={canExpand ? { height: `${SCROLL_RUNWAY_VH}vh` } : undefined}
        >
          <div
            className={cn(
              'scroll-expand-frame-frame',
              canExpand && '992:sticky 992:top-0 992:h-screen',
            )}
            style={!canExpand ? { height: 'auto' } : undefined}
          >
            <m.div
              className="scroll-expand-frame-heading"
              style={canExpand ? { opacity: copyOpacity } : undefined}
            >
              <Heading color="brand" level={2}>
                {block.heading}
              </Heading>
            </m.div>

            <div className="scroll-expand-frame-card-container">
              <m.div
                className="scroll-expand-frame-card-deck"
                style={{
                  width: canExpand ? imgW : IMAGE_DEFAULT_WIDTH,
                  height: canExpand ? imgH : IMAGE_DEFAULT_HEIGHT,
                }}
              >
                <div className="scroll-expand-frame-card-face">
                  <Image
                    alt={desktop.alt}
                    className={cn('scroll-expand-frame-image', 'max-1023:hidden')}
                    fill
                    priority
                    sizes="100vw"
                    src={desktop.url ?? ''}
                    style={{ objectPosition: focalObjectPosition(desktop) }}
                    unoptimized
                  />
                  {mobile && (
                    <Image
                      alt={mobile.alt}
                      className={cn('scroll-expand-frame-image', '1023:hidden')}
                      fill
                      priority
                      sizes="100vw"
                      src={mobile.url ?? ''}
                      style={{ objectPosition: focalObjectPosition(mobile) }}
                      unoptimized
                    />
                  )}
                </div>
              </m.div>
            </div>

            <m.div
              className="scroll-expand-frame-body"
              style={canExpand ? { opacity: copyOpacity } : undefined}
            >
              <Stack align="center" gap={23} mobileGap={15}>
                {block.description && <Prose color="brand-light">{block.description}</Prose>}
                <CMSButton color="brand" data={block.cta} />
              </Stack>
            </m.div>
          </div>
        </div>
      </div>
    </LazyMotion>
  )
}
