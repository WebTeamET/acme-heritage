'use client'

import Image from 'next/image'
import { type MouseEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useLenis } from 'lenis/react'
import { LazyMotion, domAnimation, m, useMotionValueEvent, useScroll } from 'motion/react'

import { Container, Heading, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

// One slide change per scroll gesture — bump this up to slow the slider
// down further on fast trackpad flicks, lower it to make it snappier.
const GESTURE_LOCK_MS = 500

export function SliderWithContent({ sectionId, ...block }: BlockProps<'sliderWithContent'>) {
  const { heading, items } = block

  const venueItems = (items ?? [])
    .map((entry) => {
      const image = resolveMedia(entry.image)
      if (!image) return null
      const imageMobile = resolveMedia(entry.imageMobile) ?? image
      return { ...entry, image, imageMobile }
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  const itemCount = venueItems.length

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    watchDrag: false,
  })

  const lenis = useLenis()
  const [activeIndex, setActiveIndex] = useState(0)
  const thumbButtonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const thumbsContainerRef = useRef<HTMLDivElement>(null)
  const thumbDragRef = useRef({ isDragging: false, hasMoved: false, startY: 0, startScrollTop: 0 })
  const scrollFrameRef = useRef<HTMLDivElement>(null)
  const latestTargetIndexRef = useRef(0)
  const isSteppingRef = useRef(false)
  const stepTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const { scrollYProgress } = useScroll({
    target: scrollFrameRef,
    offset: ['start start', 'end end'],
  })

  // Cap one slide change per scroll gesture — fast trackpad flicks otherwise
  // rack up scroll distance across several 100vh sections in a single burst,
  // jumping the index straight past intermediate slides. We never drop a
  // scroll update outright (that leaves the index stuck behind the real
  // scroll position) — instead each step re-queues itself until the slide
  // catches up with wherever the page actually scrolled to.
  const stepToward = useCallback(() => {
    if (!emblaApi || isSteppingRef.current) return
    const currentIndex = emblaApi.selectedScrollSnap()
    const targetIndex = latestTargetIndexRef.current
    if (currentIndex === targetIndex) return

    const step = targetIndex > currentIndex ? 1 : -1
    emblaApi.scrollTo(currentIndex + step)

    isSteppingRef.current = true
    stepTimeoutRef.current = setTimeout(() => {
      isSteppingRef.current = false
      stepToward()
    }, GESTURE_LOCK_MS)
  }, [emblaApi])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (!emblaApi || !itemCount) return
    latestTargetIndexRef.current = Math.max(
      0,
      Math.min(itemCount - 1, Math.floor(progress * itemCount)),
    )
    stepToward()
  })

  useEffect(() => {
    return () => {
      if (stepTimeoutRef.current) clearTimeout(stepTimeoutRef.current)
    }
  }, [])

  const handleSelect = useCallback(() => {
    if (!emblaApi) return
    setActiveIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', handleSelect)
    handleSelect()
    return () => {
      emblaApi.off('select', handleSelect)
    }
  }, [emblaApi, handleSelect])

  const isFirstThumbScroll = useRef(true)

  useEffect(() => {
    if (isFirstThumbScroll.current) {
      isFirstThumbScroll.current = false
      return
    }
    thumbButtonRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }, [activeIndex])

  const handleThumbClick = useCallback(
    (index: number) => {
      if (!emblaApi) return
      // Sync the scroll-driven target and cancel any in-flight step so a
      // pending gesture step doesn't drag the slide back afterwards.
      if (stepTimeoutRef.current) clearTimeout(stepTimeoutRef.current)
      isSteppingRef.current = false
      latestTargetIndexRef.current = index
      emblaApi.scrollTo(index)

      // The carousel index is only ever a reflection of real scroll
      // position — jumping it without moving the page leaves them out of
      // sync, and the next scroll tick then steps back through every slide
      // to "correct" it. Snap the real scroll position to match instead.
      const frame = scrollFrameRef.current
      if (frame && itemCount) {
        const frameTop = frame.getBoundingClientRect().top + window.scrollY
        const scrollableDistance = Math.max(0, frame.offsetHeight - window.innerHeight)
        const progress = (index + 0.5) / itemCount
        const targetScrollY = frameTop + progress * scrollableDistance
        if (lenis) {
          lenis.scrollTo(targetScrollY, { immediate: true })
        } else {
          window.scrollTo(0, targetScrollY)
        }
      }
    },
    [emblaApi, itemCount, lenis],
  )

  const handleThumbsPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const container = thumbsContainerRef.current
    if (!container) return
    thumbDragRef.current = {
      isDragging: true,
      hasMoved: false,
      startY: event.clientY,
      startScrollTop: container.scrollTop,
    }
  }, [])

  const handleThumbsPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const container = thumbsContainerRef.current
    const drag = thumbDragRef.current
    if (!container || !drag.isDragging) return
    const deltaY = event.clientY - drag.startY
    if (!drag.hasMoved && Math.abs(deltaY) > 5) {
      drag.hasMoved = true
      container.setPointerCapture(event.pointerId)
    }
    if (drag.hasMoved) container.scrollTop = drag.startScrollTop - deltaY
  }, [])

  const handleThumbsPointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const container = thumbsContainerRef.current
    thumbDragRef.current.isDragging = false
    if (container?.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId)
    }
  }, [])

  const handleThumbClickCapture = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (thumbDragRef.current.hasMoved) {
      event.preventDefault()
      event.stopPropagation()
      thumbDragRef.current.hasMoved = false
    }
  }, [])

  if (!venueItems.length) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('slider-with-content-section general-padding relative')}
      styling={block}
    >
      <div
        ref={scrollFrameRef}
        className={cn('slider-with-content-frame max-640:hidden relative')}
        style={{ height: `${itemCount * 100}vh` }}
      >
        <div className={cn('slider-with-content-sticky sticky top-0 overflow-hidden')}>
          <div className={cn('slider-with-content-main relative overflow-hidden')} ref={emblaRef}>
            <div className={cn('slider-with-content-track flex h-full touch-pan-y select-none')}>
              {venueItems.map((item, index) => (
                <div
                  className={cn(
                    'slider-with-content-slide relative h-full w-full min-w-0 flex-none',
                  )}
                  key={item.id ?? index}
                >
                  <Image
                    src={item.image.url ?? ''}
                    alt={item.image.alt}
                    fill
                    className={cn('slider-with-content-bg-image object-cover')}
                    unoptimized
                  />
                </div>
              ))}
            </div>
            <span
              aria-hidden="true"
              className={cn('slider-with-content-gradient absolute inset-0')}
            />
          </div>

          <div className={cn('slider-with-content-panel absolute flex flex-col')}>
            <Heading level={2} color="white" className={cn('slider-with-content-heading')}>
              {heading}
            </Heading>

            <LazyMotion features={domAnimation} strict>
              <div
                data-lenis-prevent
                ref={thumbsContainerRef}
                onPointerDown={handleThumbsPointerDown}
                onPointerMove={handleThumbsPointerMove}
                onPointerUp={handleThumbsPointerUp}
                onPointerLeave={handleThumbsPointerUp}
                onClickCapture={handleThumbClickCapture}
                className={cn(
                  'slider-with-content-list flex cursor-grab flex-col overflow-y-auto select-none',
                )}
              >
                {venueItems.map((item, index) => {
                  const isActive = index === activeIndex
                  return (
                    <div
                      key={item.id ?? index}
                      className={cn('slider-with-content-row flex items-stretch')}
                    >
                      <div className="flex items-center">
                        <button
                          type="button"
                          aria-label={`Show ${item.title}`}
                          ref={(node) => {
                            thumbButtonRefs.current[index] = node
                          }}
                          onClick={() => handleThumbClick(index)}
                          className={cn(
                            'slider-with-content-thumb relative flex-none cursor-pointer',
                            isActive && 'slider-with-content-thumb--active',
                          )}
                        >
                          <Image
                            src={item.image.url ?? ''}
                            alt={item.image.alt}
                            fill
                            className={cn('slider-with-content-thumb-image object-cover')}
                            unoptimized
                          />
                          <span
                            aria-hidden="true"
                            className={cn(
                              'slider-with-content-thumb-overlay absolute inset-0',
                              isActive && 'slider-with-content-thumb-overlay--active',
                            )}
                          />
                          <span
                            aria-hidden="true"
                            className={cn(
                              'slider-with-content-thumb-frame absolute inset-0',
                              isActive && 'slider-with-content-thumb-frame--active',
                            )}
                          />
                        </button>
                      </div>

                      <m.div
                        aria-hidden={!isActive}
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
                        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className={cn(
                          'slider-with-content-text flex flex-col',
                          !isActive && 'pointer-events-none',
                        )}
                      >
                        <Heading level={4} color="white" className="capitalize">
                          {item.title}
                        </Heading>
                        {item.tag && (
                          <Prose color="white" className={cn('slider-with-content-tag')}>
                            {item.tag}
                          </Prose>
                        )}
                        {item.description && (
                          <Prose
                            color="white"
                            className={cn('slider-with-content-description mt-21')}
                          >
                            {item.description}
                          </Prose>
                        )}
                      </m.div>
                    </div>
                  )
                })}
              </div>
            </LazyMotion>
          </div>
        </div>
      </div>

      <section>
        <Container
          className={cn('slider-with-content-mobile 640:hidden max-992:px-26! flex flex-col')}
        >
          <Heading level={2} color="brand" className={cn('slider-with-content-mobile-heading')}>
            {heading}
          </Heading>

          {venueItems.map((item, index) => (
            <div
              key={item.id ?? index}
              className={cn('slider-with-content-mobile-item flex items-center')}
            >
              <div
                className={cn('slider-with-content-mobile-image relative aspect-square flex-none')}
              >
                <Image
                  src={item.imageMobile.url ?? ''}
                  alt={item.imageMobile.alt}
                  fill
                  className={cn('slider-with-content-mobile-image-el object-cover')}
                  unoptimized
                />
              </div>
              <div className={cn('slider-with-content-mobile-text flex flex-col')}>
                <Heading level={2} color="brand" className="capitalize">
                  {item.title}
                </Heading>
                {item.tag && (
                  <Prose color="brand" className={cn('slider-with-content-tag')}>
                    {item.tag}
                  </Prose>
                )}
                {item.description && (
                  <Prose color="brand" className={cn('slider-with-content-description mt-18')}>
                    {item.description}
                  </Prose>
                )}
              </div>
            </div>
          ))}
        </Container>
      </section>
    </Section>
  )
}
