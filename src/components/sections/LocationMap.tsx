'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

import { resolveHref } from '@/components/CMSLink'
import { Button, Heading, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

const PIN_CLASSES = [
  'location-map-pin-heritage',
  'location-map-pin-airport',
  'location-map-pin-dzong',
  'location-map-pin-taktsang',
  'location-map-pin-kyichu',
]

export function LocationMap({ sectionId, ...block }: BlockProps<'locationMap'>) {
  const { points } = block

  const locationPoints = (points ?? [])
    .map((entry) => {
      const image = resolveMedia(entry.image)
      if (!image) return null
      const imageMobile = resolveMedia(entry.imageMobile) ?? image
      return { ...entry, image, imageMobile }
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [activeIndex, setActiveIndex] = useState(0)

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

  const handlePinClick = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index)
    },
    [emblaApi],
  )

  if (!locationPoints.length) return null

  const activePoint = locationPoints[activeIndex]
  const activeCta = activePoint?.showCta ? activePoint.cta : null
  const href = activeCta?.label ? resolveHref(activeCta) : null

  return (
    <Section autoId={sectionId} className="location-map-section relative" styling={block}>
      <div className="location-map-frame relative overflow-hidden">
        <Image
          src="/assets/decorative/location-map.webp"
          alt="Satellite map of the Paro Valley"
          width={1889}
          height={833}
          className="location-map-satellite absolute inset-0 max-992:hidden"
          unoptimized
        />
        <Image
          src="/assets/decorative/location-map-mobile.webp"
          alt="Satellite map of the Paro Valley"
          width={1024}
          height={452}
          className="location-map-satellite-mobile absolute inset-0 992:hidden"
          unoptimized
        />
        <span aria-hidden="true" className="location-map-tint absolute inset-0" />

        {locationPoints.map((point, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={point.id ?? index}
              type="button"
              aria-label={`Show ${point.title}`}
              aria-pressed={isActive}
              onClick={() => handlePinClick(index)}
              className={cn(
                'location-map-pin absolute',
                PIN_CLASSES[index % PIN_CLASSES.length],
                isActive && 'location-map-pin-core-active',
              )}
            >
              <span aria-hidden="true" className="location-map-pin-ring-outer" />
              <span aria-hidden="true" className="location-map-pin-ring-inner" />
              <span aria-hidden="true" className="location-map-pin-core relative" />
            </button>
          )
        })}
      </div>

      <div className="location-map-card-wrap">
        <div className="location-map-card relative flex flex-col items-center">
          <Image
            src="/assets/decorative/location-map-card.webp"
            alt=""
            aria-hidden="true"
            fill
            className="location-map-card-bg object-cover"
            unoptimized
          />

          <div className="location-map-card-label relative font-accent text-18 leading-35 text-brand text-center -rotate-[3.92deg] 1199:max-1366:leading-30 1024:max-1199:leading-26">
            Map of Paro Valley
          </div>

          <div className="location-map-viewport relative w-full overflow-hidden" ref={emblaRef}>
            <div className="location-map-track flex touch-pan-y select-none">
              {locationPoints.map((point, index) => (
                <div
                  key={point.id ?? index}
                  className="location-map-slide flex w-full min-w-0 flex-none flex-col items-center px-1"
                >
                  <Heading level={2} color="brand" className="location-map-title">
                    {point.title}
                  </Heading>

                  <div className="location-map-polaroid relative">
                    <Image
                      src="/assets/decorative/location-map-polaroid.webp"
                      alt=""
                      aria-hidden="true"
                      width={620}
                      height={656}
                      className="location-map-polaroid-frame absolute inset-0"
                      unoptimized
                    />
                    <Image
                      src={point.image.url ?? ''}
                      alt={point.image.alt}
                      width={720}
                      height={480}
                      className="location-map-polaroid-photo absolute max-1023:hidden"
                      unoptimized
                    />
                    {point.imageMobile && (
                      <Image
                        src={point.imageMobile.url ?? ''}
                        alt={point.imageMobile.alt}
                        width={720}
                        height={480}
                        className="location-map-polaroid-photo absolute 1023:hidden"
                        unoptimized
                      />
                    )}
                  </div>

                  {point.description && (
                    <Prose color="brand-light" className="location-map-copy">
                      {point.description}
                    </Prose>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="location-map-nav absolute flex items-center justify-between">
            <button
              type="button"
              aria-label="Show previous location"
              onClick={() => emblaApi?.scrollPrev()}
              className="location-map-arrow location-map-arrow-prev outline-none"
            >
              <Image
                src="/assets/icons/location-map-arrow.svg"
                alt=""
                aria-hidden="true"
                width={11}
                height={13}
                className="location-map-arrow-icon w-11 h-13"
                unoptimized
              />
            </button>
            <button
              type="button"
              aria-label="Show next location"
              onClick={() => emblaApi?.scrollNext()}
              className="location-map-arrow location-map-arrow-next"
            >
              <Image
                src="/assets/icons/location-map-arrow.svg"
                alt=""
                aria-hidden="true"
                width={11}
                height={13}
                className="location-map-arrow-icon w-11 h-13"
                unoptimized
              />
            </button>
          </div>

          {href && activeCta && (
            <Button
              as="a"
              href={href}
              variant="outlined"
              color="brand"
              className="location-map-cta"
              aria-label={activeCta.label}
              {...(activeCta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {activeCta.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  )
}
