'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, useScroll, useSpring, useTransform } from 'motion/react'

import { Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function JourneyHorizontalScroll({
  sectionId,
  ...block
}: BlockProps<'journeyHorizontalScroll'>) {
  const {
    backgroundImage,
    backgroundImageMobile,
    mapImage,
    dayOne,
    dayTwo,
    featurePhoto,
    dayThree,
  } = block

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [scrollDistance, setScrollDistance] = useState(0)

  useEffect(() => {
    const trackEl = trackRef.current
    const frameEl = frameRef.current
    if (!trackEl || !frameEl) return

    const updateDistance = () => {
      setScrollDistance(Math.max(0, trackEl.scrollWidth - frameEl.clientWidth))
    }

    updateDistance()

    const resizeObserver = new ResizeObserver(updateDistance)
    resizeObserver.observe(trackEl)
    resizeObserver.observe(frameEl)

    return () => resizeObserver.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  })

  const rawTrackX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance])
  // Adds ~200ms lag behind raw scroll so the track eases in rather than snapping 1:1 — client feedback: mobile felt too fast.
  const trackX = useSpring(rawTrackX, { duration: 0.2, bounce: 0 })

  const background = resolveMedia(backgroundImage)
  const backgroundMobile = resolveMedia(backgroundImageMobile) ?? background
  const map = resolveMedia(mapImage)
  const flower1 = resolveMedia(block.flowerImage1)
  const flower2 = resolveMedia(block.flowerImage2)
  const flower3 = resolveMedia(block.flowerImage3)

  const dayOneImage = resolveMedia(dayOne?.image)
  const dayOneImageMobile = resolveMedia(dayOne?.imageMobile) ?? dayOneImage
  const memoImage = resolveMedia(dayOne?.memo?.image)

  const dayTwoImage = resolveMedia(dayTwo?.image)
  const dayTwoImageMobile = resolveMedia(dayTwo?.imageMobile) ?? dayTwoImage

  const featureImage = resolveMedia(featurePhoto?.image)
  const featureImageMobile = resolveMedia(featurePhoto?.imageMobile) ?? featureImage
  const ticketImage = resolveMedia(featurePhoto?.ticketImage)

  const dayThreeImage = resolveMedia(dayThree?.image)
  const dayThreeImageMobile = resolveMedia(dayThree?.imageMobile) ?? dayThreeImage

  if (!background) return null

  return (
    <LazyMotion features={domAnimation}>
      <Section autoId={sectionId} styling={block} className="journey-horizontal-scroll-section">
        <div ref={scrollContainerRef} style={{ height: `calc(100vh + ${scrollDistance}px)` }}>
          <div ref={frameRef} className="journey-horizontal-scroll-frame">
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <filter id="journeyScrollNoiseFilter" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="1"
                  numOctaves="2"
                  stitchTiles="stitch"
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0.33 0.33 0.33 0 0"
                  result="monoNoise"
                />
                <feComponentTransfer in="monoNoise" result="adjustedNoise">
                  <feFuncA type="linear" slope="0.8" intercept="0" />
                </feComponentTransfer>
                <feFlood floodColor="#000000" floodOpacity="0.8" result="tint" />
                <feComposite in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
                <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
              </filter>
            </svg>

            <Image
              alt={backgroundMobile?.alt ?? ''}
              className="journey-horizontal-scroll-bg"
              fill
              src={backgroundMobile?.url ?? ''}
              unoptimized
            />
            <div className="journey-horizontal-scroll-overlay" />

            <m.div ref={trackRef} className="journey-horizontal-scroll-track" style={{ x: trackX }}>
              {map && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className="journey-horizontal-scroll-map"
                  height={400}
                  src={map.url ?? ''}
                  unoptimized
                  width={1000}
                />
              )}
              {flower1 && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className="journey-horizontal-scroll-flower-1"
                  height={110}
                  src={flower1.url ?? ''}
                  unoptimized
                  width={115}
                />
              )}
              {flower3 && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className="journey-horizontal-scroll-flower-3"
                  height={86}
                  src={flower3.url ?? ''}
                  unoptimized
                  width={84}
                />
              )}
              {flower2 && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className="journey-horizontal-scroll-flower-2"
                  height={438}
                  src={flower2.url ?? ''}
                  unoptimized
                  width={438}
                />
              )}

              <Stack className="640:pt-204 640:pl-166 640:h-fit pt-123 pl-24" direction="col">
                {dayOneImage && (
                  <Stack className="max-640:flex-col" direction="row" gap={41} mobileGap={40}>
                    <div className="journey-horizontal-scroll-card">
                      <Image
                        alt={dayOneImageMobile?.alt ?? ''}
                        className="journey-horizontal-scroll-card-image"
                        fill
                        src={dayOneImageMobile?.url ?? ''}
                        unoptimized
                      />
                    </div>
                    <Stack className="992:self-end mb-40" gap={12} mobileGap={24}>
                      <Heading className="uppercase" color="white" level={2}>
                        {dayOne.heading}
                      </Heading>
                      {dayOne.description && (
                        <Prose className="max-w-222" color="white">
                          {dayOne.description}
                        </Prose>
                      )}
                    </Stack>
                  </Stack>
                )}
                {memoImage && (
                  <div className="journey-horizontal-scroll-memo max-992:hidden -bottom-120 ml-90">
                    <Image
                      alt=""
                      aria-hidden="true"
                      className="journey-horizontal-scroll-memo-image"
                      fill
                      src={memoImage.url ?? ''}
                      style={{ filter: 'url(#journeyScrollNoiseFilter)' }}
                      unoptimized
                    />
                    {dayOne.memo?.text && (
                      <Prose className="journey-horizontal-scroll-memo-text" color="white">
                        {dayOne.memo.text}
                      </Prose>
                    )}
                  </div>
                )}
              </Stack>

              {dayTwoImage && (
                <Stack
                  className="992:mb-100 max-640:flex-col-reverse max-640:-bottom-100 max-640:mt-auto max-640:ml-100 relative self-end"
                  direction="row"
                  gap={51}
                >
                  <div className="journey-horizontal-scroll-postcard">
                    <Image
                      alt={dayTwoImageMobile?.alt ?? ''}
                      className="journey-horizontal-scroll-postcard-bg"
                      fill
                      src={dayTwoImageMobile?.url ?? ''}
                      unoptimized
                    />
                  </div>
                  <Stack className="992:self-center" direction="col" gap={26}>
                    <Heading className="uppercase" color="white" level={2}>
                      {dayTwo.heading}
                    </Heading>
                    {dayTwo.description && (
                      <Prose className="max-w-222" color="white">
                        {dayTwo.description}
                      </Prose>
                    )}
                  </Stack>
                </Stack>
              )}

              {featureImage && (
                <Stack className="relative self-center">
                  <div className="journey-big-img-wrapper">
                    <Image
                      alt={featureImageMobile?.alt ?? ''}
                      className="journey-big-img"
                      fill
                      src={featureImageMobile?.url ?? ''}
                      style={{ filter: 'url(#journeyScrollNoiseFilter)' }}
                      unoptimized
                    />
                    {ticketImage && (
                      <div className="journey-ticket-img-wrapper">
                        <Image
                          alt=""
                          aria-hidden="true"
                          className="journey-ticket-img"
                          fill
                          src={ticketImage.url ?? ''}
                          unoptimized
                        />
                      </div>
                    )}
                  </div>
                </Stack>
              )}

              {dayThreeImage && (
                <Stack className="mr-165 ml-203 self-center" direction="col">
                  <Stack className="max-640:flex-col" direction="row" gap={41} mobileGap={40}>
                    <div className="journey-horizontal-scroll-card border-cream!">
                      <Image
                        alt={dayThreeImageMobile?.alt ?? ''}
                        className="journey-horizontal-scroll-card-image"
                        fill
                        src={dayThreeImageMobile?.url ?? ''}
                        unoptimized
                      />
                    </div>
                    <Stack className="992:self-end mb-40" gap={12} mobileGap={24}>
                      <Heading className="uppercase" color="white" level={2}>
                        {dayThree.heading}
                      </Heading>
                      {dayThree.description && (
                        <Prose className="max-w-222" color="white">
                          {dayThree.description}
                        </Prose>
                      )}
                    </Stack>
                  </Stack>
                </Stack>
              )}
            </m.div>
          </div>
        </div>
      </Section>
    </LazyMotion>
  )
}
