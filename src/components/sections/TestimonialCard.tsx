'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef } from 'react'

import { Container, Prose } from '@/components/ui'
import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

export function TestimonialCard({ sectionId, ...block }: BlockProps<'testimonial-card'>) {
  const desktop = resolveMedia(block.backgroundImage)
  const mobile = resolveMedia(block.backgroundImageMobile) ?? desktop

  const wrapperRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const wrapperEl = wrapperRef.current
    const textEl = textRef.current
    if (!wrapperEl || !textEl) return

    const recalcCardSize = () => {
      wrapperEl.style.width = ''
      wrapperEl.style.height = ''
      wrapperEl.style.maxWidth = ''

      const baseRect = wrapperEl.getBoundingClientRect()
      const baseWidth = baseRect.width
      const baseHeight = baseRect.height

      let scale = 1
      for (let attempt = 0; attempt < 8; attempt += 1) {
        wrapperEl.style.maxWidth = scale > 1 ? 'none' : ''
        wrapperEl.style.width = `${baseWidth * scale}px`
        wrapperEl.style.height = `${baseHeight * scale}px`

        const requiredHeight = textEl.scrollHeight
        const availableHeight = textEl.clientHeight
        if (requiredHeight <= availableHeight) break

        scale *= (requiredHeight / availableHeight) * 1.01
      }

      if (scale <= 1) {
        wrapperEl.style.width = ''
        wrapperEl.style.height = ''
        wrapperEl.style.maxWidth = ''
      }
    }

    recalcCardSize()
    document.fonts?.ready.then(recalcCardSize)

    const resizeObserver = new ResizeObserver(() => recalcCardSize())
    resizeObserver.observe(wrapperEl.parentElement ?? wrapperEl)
    window.addEventListener('resize', recalcCardSize)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', recalcCardSize)
    }
  }, [])

  if (!desktop) return null

  return (
    <Section autoId={sectionId} styling={block} className='general-padding'>
      <Container className={cn('testimonial-card-section', 'max-640:pr-30 max-640:pl-40')}>
        <div className="testimonial-card-wrapper" ref={wrapperRef}>
          {/* Filter id is namespaced (not the reference's bare `noiseFilter`) since Stay
              Accomodation Cards on the same page also defines a `noiseFilter` — duplicate
              SVG ids resolve to whichever one the browser sees first. */}
          <svg height="0" style={{ position: 'absolute' }} width="0">
            <filter height="100%" id="testimonialCardNoiseFilter" width="100%" x="0%" y="0%">
              <feTurbulence
                baseFrequency="1.58"
                id="noiseTurb"
                numOctaves="2"
                result="noise"
                stitchTiles="stitch"
                type="fractalNoise"
              />
              <feColorMatrix
                id="noiseMono"
                in="noise"
                result="monoNoise"
                type="matrix"
                values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        0.33 0.33 0.33 0 0"
              />
              <feComponentTransfer id="noiseDensity" in="monoNoise" result="adjustedNoise">
                <feFuncA id="noiseDensityFunc" intercept="0" slope="0.2" type="linear" />
              </feComponentTransfer>
              <feFlood floodColor="#000000" floodOpacity="0.4" id="noiseColor" result="tint" />
              <feComposite id="noiseComposite" in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
              <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
            </filter>
          </svg>

          <div className="testimonial-card-bg">
            <Image
              alt={desktop.alt}
              className="testimonial-card-bg-image max-992:hidden"
              fill
              src={desktop.url ?? ''}
              style={{ filter: 'url(#testimonialCardNoiseFilter)', objectPosition: focalObjectPosition(desktop) }}
              unoptimized
            />
            {mobile && (
              <Image
                alt={mobile.alt}
                className="testimonial-card-bg-image 992:hidden"
                fill
                src={mobile.url ?? ''}
                style={{ filter: 'url(#testimonialCardNoiseFilter)', objectPosition: focalObjectPosition(mobile) }}
                unoptimized
              />
            )}
          </div>

          <div className="testimonial-card-inner">
            <div className="testimonial-card-paper-wrap">
              <div aria-hidden="true" className="testimonial-card-paper-back">
                <Image
                  alt=""
                  className="testimonial-card-paper-image"
                  fill
                  src="/assets/decorative/testimonial-card-paper.webp"
                  unoptimized
                />
              </div>

              <div className="testimonial-card-paper-front">
                <Image
                  alt=""
                  aria-hidden="true"
                  className="testimonial-card-paper-image"
                  fill
                  src="/assets/decorative/testimonial-card-paper.webp"
                  unoptimized
                />
                <div className="testimonial-card-text" ref={textRef}>
                  <Prose className="testimonial-card-quote" color="ink">
                    {block.quote}
                  </Prose>
                  <div className="testimonial-card-attribution">
                    <Prose className="testimonial-card-author-name" color="ink">
                      {block.authorName}
                    </Prose>
                    {(block.authorLocation || block.authorDate) && (
                      <Prose className="testimonial-card-author-location" color="ink">
                        {[block.authorLocation, block.authorDate].filter(Boolean).join(', ')}
                      </Prose>
                    )}
                  </div>
                </div>
              </div>

              <div aria-hidden="true" className="testimonial-card-stamp">
                <Image
                  alt=""
                  className="testimonial-card-stamp-image"
                  fill
                  src="/assets/decorative/testimonial-card-stamp.webp"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
