'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { LazyMotion, domAnimation, m, useScroll, useSpring, useTransform } from 'motion/react'

import { resolveHref } from '@/components/CMSLink'
import { Button, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

/**
 * Below this width the pinned section is shortened (see `pinLength`). The 640 breakpoint is the one
 * this block's own CSS already switches on (`.horizontal-scroll-card`, `-map`, `-postcard`).
 */
const MOBILE_BREAKPOINT = 640

/**
 * Fraction of the horizontal travel used as vertical scroll length on mobile. At 1 the section
 * pinned for ~2.1 viewport heights on a 390px screen to pan a track 3.5 frame-widths wide, which
 * read as the page being stuck. The track still travels its full distance — it just does so over
 * less scrolling.
 */
const MOBILE_PIN_FACTOR = 0.5

export function HorizontalScroll({ sectionId, ...block }: BlockProps<'horizontalScroll'>) {
  const { backgroundImage, backgroundImageMobile, mapImage, mapImageMobile, journey, memo, postcard, closing } = block

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [scrollDistance, setScrollDistance] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const trackEl = trackRef.current
    const frameEl = frameRef.current
    if (!trackEl || !frameEl) return

    const updateDistance = () => {
      setScrollDistance(Math.max(0, trackEl.scrollWidth - frameEl.clientWidth))
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    updateDistance()

    const resizeObserver = new ResizeObserver(updateDistance)
    resizeObserver.observe(trackEl)
    resizeObserver.observe(frameEl)
    window.addEventListener('resize', updateDistance)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateDistance)
    }
  }, [])

  // How far the page scrolls while the section is pinned. Shortened on mobile; the track's own
  // travel (`trackX`) is unchanged, so nothing is cut off — it just pans faster per pixel scrolled.
  const pinLength = Math.round(scrollDistance * (isMobile ? MOBILE_PIN_FACTOR : 1))

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  })

  const rawTrackX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance + 60])
  const trackX = useSpring(rawTrackX, { duration: isMobile ? 0.4 : 0.2, bounce: 0 })

  const background = resolveMedia(backgroundImage)
  const backgroundMobile = resolveMedia(backgroundImageMobile) ?? background
  const map = resolveMedia(mapImage)
  const mapMobile = resolveMedia(mapImageMobile) ?? map

  const journeyImage = resolveMedia(journey?.image)
  const journeyImageMobile = resolveMedia(journey?.imageMobile) ?? journeyImage
  const journeyHref = journey?.cta?.label ? resolveHref(journey.cta) : null

  const memoImage = resolveMedia(memo?.image)
  const memoImageMobile = resolveMedia(memo?.imageMobile) ?? memoImage

  const postcardBackground = resolveMedia(postcard?.postcardBackgroundImage)
  const postcardBackgroundMobile =
    resolveMedia(postcard?.postcardBackgroundImageMobile) ?? postcardBackground
  const postcardImage = resolveMedia(postcard?.postcardImage)
  const postcardImageMobile = resolveMedia(postcard?.postcardImageMobile) ?? postcardImage
  const stampImage = resolveMedia(postcard?.stampImage)
  const stampImageMobile = resolveMedia(postcard?.stampImageMobile) ?? stampImage
  const destinationHref = postcard?.cta?.label ? resolveHref(postcard.cta) : null

  const closingImage = resolveMedia(closing?.image)
  const closingImageMobile = resolveMedia(closing?.imageMobile) ?? closingImage

  if (!background) return null

  return (
    <LazyMotion features={domAnimation}>
      <Section
        autoId={sectionId}
        className={cn('horizontal-scroll-section')}
        styling={block}
      >
        <div ref={scrollContainerRef} style={{ height: `calc(100vh + ${pinLength}px)` }}>
          <div ref={frameRef} className={cn('horizontal-scroll-frame')}>
            <Image
              alt={backgroundMobile?.alt ?? ''}
              className={cn('horizontal-scroll-bg')}
              fill
              src={backgroundMobile?.url ?? ''}
              unoptimized
            />
            <div className={cn('horizontal-scroll-overlay')} />

            <m.div ref={trackRef} className={cn('horizontal-scroll-track')} style={{ x: trackX }}>
              {map && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className={cn('horizontal-scroll-map')}
                  height={500}
                  src={mapMobile?.url ?? ''}
                  unoptimized
                  width={1400}
                />
              )}
              <Stack className={cn('pt-123 pl-24 640:pt-205 640:pl-214 640:h-fit')} direction="col">
                <Stack className="max-640:flex-col" direction="row" gap={52} mobileGap={40}>
                  {journeyImage && (
                    <div className={cn('horizontal-scroll-card')}>
                      <Image
                        alt={journeyImageMobile?.alt ?? ''}
                        className={cn('horizontal-scroll-card-image')}
                        fill
                        src={journeyImageMobile?.url ?? ''}
                        unoptimized
                      />
                    </div>
                  )}
                  {journey?.heading && (
                    <Stack className="self-end mb-60" gap={12} mobileGap={24}>
                      <h2 className="font-display font-normal tracking-normal text-balance text-20 leading-28 992:text-30 992:leading-41 text-white uppercase">
                        {journey.heading}
                      </h2>
                      {journey.description && (
                        <Prose className={cn('max-w-311')} color="white">
                          {journey.description}
                        </Prose>
                      )}
                      {journeyHref && (
                        <Button
                          as="a"
                          className="mt-11"
                          color="white"
                          href={journeyHref}
                          variant="link"
                          {...(journey.cta?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {journey.cta?.label}
                        </Button>
                      )}
                    </Stack>
                  )}
                </Stack>

                {memoImage && (
                  <div className={cn('horizontal-scroll-memo', '-bottom-100 ml-90', 'max-992:hidden')}>
                    <Image
                      alt=""
                      aria-hidden="true"
                      className={cn('horizontal-scroll-memo-image')}
                      fill
                      src={memoImageMobile?.url ?? ''}
                      unoptimized
                    />
                    {memo?.text && (
                      <Prose className={cn('horizontal-scroll-memo-text')} color="white">
                        {memo.text}
                      </Prose>
                    )}
                  </div>
                )}
              </Stack>
              <Stack
                className={cn(
                  'self-center relative max-640:flex-col-reverse max-640:-bottom-100 max-640:mt-auto max-640:ml-65',
                )}
                direction="row"
                gap={49}
              >
                {postcardImage && (
                  <div className={cn('horizontal-scroll-postcard')}>
                    {postcardBackground && (
                      <Image
                        alt=""
                        aria-hidden="true"
                        className={cn('horizontal-scroll-postcard-bg')}
                        fill
                        src={postcardBackgroundMobile?.url ?? ''}
                        unoptimized
                      />
                    )}
                    <Image
                      alt={postcardImageMobile?.alt ?? ''}
                      className={cn('horizontal-scroll-postcard-image')}
                      height={390}
                      src={postcardImageMobile?.url ?? ''}
                      unoptimized
                      width={272}
                    />
                    {stampImage && (
                      <Image
                        alt=""
                        aria-hidden="true"
                        className={cn('horizontal-scroll-postcard-stamp')}
                        height={89}
                        src={stampImageMobile?.url ?? ''}
                        unoptimized
                        width={132}
                      />
                    )}
                  </div>
                )}
                {postcard?.heading && (
                  <Stack className="self-end -mb-25" direction="col" gap={26}>
                    <h2 className="font-display font-normal tracking-normal text-balance text-20 leading-28 992:text-30 992:leading-41 text-white uppercase">
                      {postcard.heading}
                    </h2>
                    <Prose className={cn('max-w-405 space-y-20')} color="white">
                      {[postcard.location, postcard.description].filter(Boolean)}
                    </Prose>
                    {destinationHref && (
                      <Button
                        as="a"
                        color="white"
                        href={destinationHref}
                        variant="link"
                        {...(postcard.cta?.newTab
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {postcard.cta?.label}
                      </Button>
                    )}
                  </Stack>
                )}
              </Stack>
              {closingImage && (
                <Stack className={cn('relative max-640:flex-row max-640:top-1/2 640:mt-194')}>
                  <div className={cn('horizontal-scroll-note')}>
                    <Image
                      alt={closingImageMobile?.alt ?? ''}
                      className={cn('horizontal-scroll-note-image')}
                      fill
                      src={closingImageMobile?.url ?? ''}
                      unoptimized
                    />
                    <div className={cn('horizontal-scroll-note-overlay')} />
                  </div>
                </Stack>
              )}
            </m.div>
          </div>
        </div>
      </Section>
    </LazyMotion>
  )
}
