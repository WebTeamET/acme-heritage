'use client'

import Image from 'next/image'
import { type MouseEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import type { BlockProps } from './BlockProps'

interface SlideImage {
  desktop: Media
  mobile: Media
}

export function ImageSlider({ sectionId, ...block }: BlockProps<'imageSlider'>) {
  const images: SlideImage[] = (block.images ?? [])
    .map((entry): SlideImage | null => {
      const desktop = resolveMedia(entry.image)
      const mobile = resolveMedia(entry.imageMobile) ?? desktop
      return desktop && mobile ? { desktop, mobile } : null
    })
    .filter((entry): entry is SlideImage => entry !== null)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const thumbButtonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const thumbsContainerRef = useRef<HTMLDivElement>(null)
  const thumbDragRef = useRef({ isDragging: false, hasMoved: false, startY: 0, startScrollTop: 0 })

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
      emblaApi?.scrollTo(index)
    },
    [emblaApi],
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

  const handlePrevClick = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const handleNextClick = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  if (!images.length) return null

  const { id, className, css } = buildSectionStyling('room-gallery-section general-padding', block, sectionId)

  return (
    <section className={className} id={id}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div className={cn('room-gallery-frame relative')}>
        <div className={cn('room-gallery-main relative overflow-hidden')} ref={emblaRef}>
          <div className={cn('room-gallery-track flex h-full touch-pan-y select-none')}>
            {images.map(({ desktop, mobile }, index) => (
              <div
                className={cn('room-gallery-slide relative h-full w-full min-w-0 flex-none')}
                key={desktop.id ?? index}
              >
                <Image
                  src={desktop.url ?? ''}
                  alt={desktop.alt}
                  fill
                  className={cn('room-gallery-image object-cover max-1023:hidden')}
                  unoptimized
                />
                <Image
                  src={mobile.url ?? ''}
                  alt={mobile.alt}
                  fill
                  className={cn('room-gallery-image object-cover 1023:hidden')}
                  unoptimized
                />
              </div>
            ))}
          </div>
          <span aria-hidden="true" className={cn('room-gallery-main-gradient absolute inset-0')} />
          <span
            aria-hidden="true"
            className={cn(
              'room-gallery-edge-fade room-gallery-edge-fade--left max-992:block absolute hidden',
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'room-gallery-edge-fade room-gallery-edge-fade--right max-992:block absolute hidden',
            )}
          />

          <button
            type="button"
            aria-label="Show previous room image"
            onClick={handlePrevClick}
            className={cn('room-gallery-nav room-gallery-nav--prev max-992:flex absolute hidden')}
          >
            <svg width="9" height="17" viewBox="0 0 9 17" fill="none" aria-hidden="true">
              <path
                d="M8.35944 15.583C6.59632 13.1234 4.72319 10.7613 2.74351 8.49396C4.68769 6.22838 6.52502 3.86813 8.2547 1.41499C8.46689 1.11404 8.67824 0.810991 8.8872 0.507222C8.69345 0.337811 8.49881 0.169409 8.30506 -3.32591e-07C8.03129 0.247434 7.75778 0.496484 7.48724 0.746744C5.06156 2.9907 2.76606 5.34848 0.600268 7.81968L-6.09312e-07 8.50403L0.604297 9.18233C0.612632 9.19171 0.622144 9.20114 0.630483 9.21051C2.82313 11.6754 5.14523 14.0255 7.59803 16.2593C7.87052 16.5075 8.14417 16.7547 8.41987 17L9 16.4847C8.78854 16.1824 8.57411 15.8825 8.35944 15.583Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Show next room image"
            onClick={handleNextClick}
            className={cn('room-gallery-nav room-gallery-nav--next max-992:flex absolute hidden')}
          >
            <svg
              width="9"
              height="17"
              viewBox="0 0 9 17"
              fill="none"
              aria-hidden="true"
              className={cn('rotate-180')}
            >
              <path
                d="M8.35944 15.583C6.59632 13.1234 4.72319 10.7613 2.74351 8.49396C4.68769 6.22838 6.52502 3.86813 8.2547 1.41499C8.46689 1.11404 8.67824 0.810991 8.8872 0.507222C8.69345 0.337811 8.49881 0.169409 8.30506 -3.32591e-07C8.03129 0.247434 7.75778 0.496484 7.48724 0.746744C5.06156 2.9907 2.76606 5.34848 0.600268 7.81968L-6.09312e-07 8.50403L0.604297 9.18233C0.612632 9.19171 0.622144 9.20114 0.630483 9.21051C2.82313 11.6754 5.14523 14.0255 7.59803 16.2593C7.87052 16.5075 8.14417 16.7547 8.41987 17L9 16.4847C8.78854 16.1824 8.57411 15.8825 8.35944 15.583Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <div
          data-lenis-prevent
          ref={thumbsContainerRef}
          onPointerDown={handleThumbsPointerDown}
          onPointerMove={handleThumbsPointerMove}
          onPointerUp={handleThumbsPointerUp}
          onPointerLeave={handleThumbsPointerUp}
          onClickCapture={handleThumbClickCapture}
          className={cn(
            'room-gallery-thumbs max-992:hidden absolute flex cursor-grab flex-col overflow-y-auto select-none',
          )}
        >
          {images.map(({ desktop }, index) => {
            const isActive = index === activeIndex
            return (
              <button
                type="button"
                aria-label={`Show ${desktop.alt}`}
                key={desktop.id ?? index}
                ref={(node) => {
                  thumbButtonRefs.current[index] = node
                }}
                onClick={() => handleThumbClick(index)}
                className={cn(
                  'room-gallery-thumb relative flex-none cursor-pointer',
                  isActive && 'room-gallery-thumb--active',
                )}
              >
                <Image
                  src={desktop.url ?? ''}
                  alt={desktop.alt}
                  fill
                  className={cn('room-gallery-thumb-image object-cover')}
                  unoptimized
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'room-gallery-thumb-overlay absolute inset-0',
                    isActive && 'room-gallery-thumb-overlay--active',
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'room-gallery-thumb-frame absolute inset-0',
                    isActive && 'room-gallery-thumb-frame--active',
                  )}
                />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
