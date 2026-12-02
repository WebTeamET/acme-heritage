'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'

type StoryTimelineBlock = BlockProps<'storyTimeline'>
type StoryTimelineItem = NonNullable<StoryTimelineBlock['items']>[number]

function VisualBlock({ item, index }: { item: StoryTimelineItem; index: number }) {
  switch (item.visualType) {
    case 'sketch-card': {
      const card = item.sketchCard
      const inner = resolveMedia(card?.innerImage)
      if (!inner) return null
      const overlayDesktop = resolveMedia(card?.overlayDesktopImage)
      const overlayMobile = resolveMedia(card?.overlayMobileImage)

      return (
        <div className="story-timeline-sketch-card">
          {overlayDesktop && (
            <div className="story-timeline-sketch-card-overlay-desktop max-992:hidden" aria-hidden="true">
              <Image
                src={overlayDesktop.url ?? ''}
                alt=""
                fill
                className="story-timeline-sketch-card-overlay-image"
                unoptimized
              />
            </div>
          )}
          {overlayMobile && (
            <div className="story-timeline-sketch-card-overlay-mobile 992:hidden" aria-hidden="true">
              <Image
                src={overlayMobile.url ?? ''}
                alt=""
                fill
                className="story-timeline-sketch-card-overlay-image"
                unoptimized
              />
            </div>
          )}
          <div className="story-timeline-sketch-card-back" aria-hidden="true">
            <Image
              src="/assets/decorative/scrapbook-intro-photo-sketch-frame.webp"
              alt=""
              fill
              className="story-timeline-sketch-card-frame-image"
              unoptimized
            />
          </div>
          <div className="story-timeline-sketch-card-front">
            <Image
              src="/assets/decorative/scrapbook-intro-photo-sketch-frame.webp"
              alt=""
              aria-hidden="true"
              fill
              className="story-timeline-sketch-card-frame-image"
              unoptimized
            />
            <Image
              src={inner.url ?? ''}
              alt={inner.alt ?? ''}
              fill
              className="story-timeline-sketch-card-inner"
              unoptimized
            />
          </div>
        </div>
      )
    }

    case 'polaroid': {
      const polaroid = item.polaroid
      const main = resolveMedia(polaroid?.mainImage)
      const inner = resolveMedia(polaroid?.innerImage)
      if (!main || !inner) return null

      return (
        <div className="story-timeline-polaroid">
          <div className="story-timeline-polaroid-main">
            <Image
              src={main.url ?? ''}
              alt={main.alt ?? ''}
              fill
              className="story-timeline-polaroid-main-image"
              unoptimized
            />
          </div>
          <div className="story-timeline-polaroid-frame-wrap">
            <div className="story-timeline-polaroid-frame">
              <div className="story-timeline-polaroid-photo-wrap">
                <Image
                  src={inner.url ?? ''}
                  alt={inner.alt ?? ''}
                  fill
                  className="story-timeline-polaroid-photo"
                  unoptimized
                />
              </div>
              <Image
                src="/assets/ui/mega-menu-polaroid-frame.png"
                alt=""
                aria-hidden="true"
                fill
                className="story-timeline-polaroid-bg"
                unoptimized
              />
            </div>
          </div>
        </div>
      )
    }

    case 'testimonial': {
      const testimonial = item.testimonial
      const background = resolveMedia(testimonial?.backgroundImage)
      if (!background || !testimonial?.quote) return null
      const filterId = `story-timeline-noise-${index}`

      return (
        <div className="story-timeline-testimonial">
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.58" numOctaves="2" stitchTiles="stitch" result="noise" />
              <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.33 0.33 0.33 0 0" result="monoNoise" />
              <feComponentTransfer in="monoNoise" result="adjustedNoise">
                <feFuncA type="linear" slope="1" intercept="0" />
              </feComponentTransfer>
              <feFlood floodColor="#000000" floodOpacity="0.8" result="tint" />
              <feComposite in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
              <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
            </filter>
          </svg>

          <div className="story-timeline-testimonial-bg">
            <Image
              src={background.url ?? ''}
              alt={background.alt ?? ''}
              aria-hidden="true"
              fill
              className="story-timeline-testimonial-bg-image"
              unoptimized
              style={{ filter: `url(#${filterId})` }}
            />
          </div>

          <div className="story-timeline-testimonial-paper-wrap">
            <div className="story-timeline-testimonial-paper-back" aria-hidden="true">
              <Image
                src="/assets/decorative/testimonial-content-layer.webp"
                alt=""
                fill
                className="story-timeline-testimonial-paper-image"
                unoptimized
              />
            </div>
            <div className="story-timeline-testimonial-paper-front">
              <Image
                src="/assets/decorative/testimonial-content-layer.webp"
                alt=""
                aria-hidden="true"
                fill
                className="story-timeline-testimonial-paper-image"
                unoptimized
              />
              <div className="story-timeline-testimonial-text">
                <Prose color="ink" className="story-timeline-testimonial-quote">
                  {testimonial.quote}
                </Prose>
                <div className="story-timeline-testimonial-attribution">
                  <Prose color="ink" className="story-timeline-testimonial-author">
                    {testimonial.authorName}
                  </Prose>
                  <Prose color="ink" className="story-timeline-testimonial-location">
                    {testimonial.authorLocation}
                  </Prose>
                </div>
              </div>
            </div>
            <div className="story-timeline-testimonial-stamp" aria-hidden="true">
              <Image
                src="/assets/decorative/testimonial-ticket-pin.webp"
                alt=""
                width={65}
                height={115}
                className="story-timeline-testimonial-stamp-image"
                unoptimized
              />
            </div>
          </div>
        </div>
      )
    }

    case 'photo':
    default: {
      const photo = item.photo
      const image = resolveMedia(photo?.image)
      if (!image) return null
      const imageMobile = resolveMedia(photo?.imageMobile) ?? image
      const overlay = resolveMedia(photo?.overlayImage)

      return (
        <div className="story-timeline-photo-wrap">
          {overlay && photo?.overlayBehind && (
            <div className="story-timeline-photo-overlay" aria-hidden="true">
              <Image
                src={overlay.url ?? ''}
                alt=""
                fill
                className="story-timeline-photo-overlay-image"
                unoptimized
              />
            </div>
          )}
          <div
            className={cn(
              'story-timeline-photo',
              photo?.style === 'tilted' && 'story-timeline-photo--tilted',
              photo?.style === 'cream' && 'story-timeline-photo--cream',
              (!photo?.style || photo.style === 'default') && 'story-timeline-photo--default',
            )}
          >
            <Image
              src={imageMobile.url ?? ''}
              alt={imageMobile.alt ?? ''}
              fill
              className="story-timeline-photo-image"
              unoptimized
            />
          </div>
          {overlay && !photo?.overlayBehind && (
            <div className="story-timeline-photo-overlay" aria-hidden="true">
              <Image
                src={overlay.url ?? ''}
                alt=""
                fill
                className="story-timeline-photo-overlay-image"
                unoptimized
              />
            </div>
          )}
        </div>
      )
    }
  }
}

function TextBlock({ item, column }: { item: StoryTimelineItem; column: 'left' | 'right' }) {
  const href = item.showCta && item.cta?.label ? item.cta : null

  return (
    <Stack direction="col" align="start" gap={24} mobileGap={24} className="story-timeline-text-block">
      <Stack direction="col" align="start" gap={3} mobileGap={12}>
        <Heading level={5} size={5} color="white" uppercase={false} className="story-timeline-year">
          {item.year}
        </Heading>
        <Heading level={3} size={2} color="white">
          {item.title}
        </Heading>
      </Stack>
      <Prose color="white" className="story-timeline-item-desc">
        {item.description}
      </Prose>
      {href && (
        <CMSButton
          data={href}
          color="white"
          className={cn('w-fit', column === 'left' && 'mt-8')}
        />
      )}
    </Stack>
  )
}

/**
 * Drives the timeline line's fill height directly from the whole section's scroll progress
 * (not just the line's own bounds) — matches the designer's raw-scroll technique 1:1 rather than
 * a framer-motion transform, since scoping progress to the line alone changes when it starts/ends.
 */
function useTimelineLineFill(sectionRef: React.RefObject<HTMLElement | null>) {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      const line = lineRef.current
      if (!section || !line) return

      const rect = section.getBoundingClientRect()
      const scrollableDistance = rect.height - window.innerHeight
      if (scrollableDistance <= 0) return

      const scrolledPast = -rect.top
      const progress = Math.max(0, Math.min(1, scrolledPast / scrollableDistance))

      const lineTrack = line.parentElement
      if (!lineTrack) return

      line.style.height = `${Math.round(progress * lineTrack.scrollHeight)}px`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [sectionRef])

  return lineRef
}

export function StoryTimeline({ sectionId, ...block }: BlockProps<'storyTimeline'>) {
  const { heading, description, backgroundImage, backgroundImageMobile, items } = block

  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useTimelineLineFill(sectionRef)

  const background = resolveMedia(backgroundImage)
  const backgroundMobile = resolveMedia(backgroundImageMobile) ?? background

  if (!background || !items?.length) return null

  const { id, className, css } = buildSectionStyling('story-timeline-section', block, sectionId)

  return (
    <section ref={sectionRef} id={id} className={className}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div className="story-timeline-bg">
        <Image
          src={background.url ?? ''}
          alt={background.alt ?? ''}
          aria-hidden="true"
          fill
          className="story-timeline-bg-image object-top max-992:hidden"
          unoptimized
        />
        <Image
          src={backgroundMobile?.url ?? ''}
          alt={backgroundMobile?.alt ?? ''}
          aria-hidden="true"
          fill
          className="story-timeline-bg-image object-top 992:hidden"
          unoptimized
        />
        <div className="story-timeline-bg-overlay" />
      </div>

      <div className="story-timeline-content">
        <Container variant="md">
          <Stack direction="col" gap={32} mobileGap={24} align="center" className="story-timeline-header">
            <Heading level={2} color="white">
              {heading}
            </Heading>
            {description && (
              <Prose color="white" className="story-timeline-description">
                {description}
              </Prose>
            )}
          </Stack>
        </Container>

        <div className="story-timeline-track">
          <div className="story-timeline-line">
            <div ref={lineRef} className="story-timeline-line-fill" />
          </div>

          {items.map((item, itemIndex) => {
            const textOnLeft = item.textSide !== 'right'
            const itemNumber = itemIndex + 1

            return (
              <div
                key={item.id ?? itemIndex}
                className={cn('story-timeline-item', 'story-timeline-item--' + itemNumber)}
              >
                <div className="story-timeline-dot" />

                <div
                  className={cn(
                    'story-timeline-item-col story-timeline-item-col--left',
                    textOnLeft ? 'story-timeline-item-col--text' : 'story-timeline-item-col--visual',
                  )}
                >
                  {textOnLeft ? (
                    <TextBlock item={item} column="left" />
                  ) : (
                    <VisualBlock item={item} index={itemIndex} />
                  )}
                </div>

                <div
                  className={cn(
                    'story-timeline-item-col story-timeline-item-col--right',
                    textOnLeft ? 'story-timeline-item-col--visual' : 'story-timeline-item-col--text',
                  )}
                >
                  {textOnLeft ? (
                    <VisualBlock item={item} index={itemIndex} />
                  ) : (
                    <TextBlock item={item} column="right" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
