'use client'

import { useState } from 'react'
import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Container, Heading, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ExploreOurJourneys({ sectionId, ...block }: BlockProps<'exploreOurJourneys'>) {
  const [activeIndex, setActiveIndex] = useState(0)
  const { heading, journeys } = block

  if (!journeys?.length) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('explore-journeys-section general-padding')}
      styling={block}
    >
      <Container variant="lg">
        {heading && (
          <Heading className={cn('explore-journeys-heading 992:hidden')} color="ink" level={2}>
            {heading}
          </Heading>
        )}

        <div className={cn('explore-journeys-list')}>
          {journeys.map((journey, index) => {
            const isActive = index === activeIndex
            const photo = resolveMedia(journey.image)
            const thumbnail = resolveMedia(journey.mobileImage) ?? photo
            const ctaHref = journey.showCta && journey.cta?.label ? resolveHref(journey.cta) : null
            const href = ctaHref ?? '/enquire'
            const linkProps = ctaHref && journey.cta?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

            if (!photo) return null

            return (
              <div
                key={journey.id ?? index}
                className={cn('explore-journeys-item', !isActive && 'explore-journeys-item--inactive')}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className={cn('explore-journeys-thumbnail')}>
                  <Image
                    alt={thumbnail?.alt ?? ''}
                    className={cn('explore-journeys-thumbnail-image')}
                    fill
                    sizes="121px"
                    src={thumbnail?.url ?? ''}
                    unoptimized
                  />
                </div>

                <div className={cn('explore-journeys-text')}>
                  <span className={cn('explore-journeys-nights mb-6 992:mb-3')}>{journey.nights}</span>

                  <Heading className={cn('explore-journeys-title mb-18 992:mb-32')} level={2}>
                    {journey.title}
                  </Heading>

                  {journey.destination && (
                    <span className={cn('explore-journeys-destination mb-12')}>{journey.destination}</span>
                  )}

                  {journey.description && (
                    <Prose className={cn('explore-journeys-description')} color="brand">
                      {journey.description}
                    </Prose>
                  )}
                </div>

                <a
                  aria-label={`View the ${journey.title} journey`}
                  className={cn('992:hidden absolute inset-0 z-10')}
                  href={href}
                  {...linkProps}
                />

                {ctaHref && (
                  <Button
                    aria-label={`View the ${journey.title} journey`}
                    as="a"
                    className={cn('max-992:!hidden')}
                    color="brand"
                    href={ctaHref}
                    variant="outlined"
                    {...linkProps}
                  >
                    {journey.cta?.label}
                  </Button>
                )}

                <div className={cn('explore-journeys-photo', isActive && 'explore-journeys-photo--active')}>
                  <Image
                    alt={photo.alt}
                    className={cn('explore-journeys-photo-image')}
                    height={338}
                    sizes="354px"
                    src={photo.url ?? ''}
                    unoptimized
                    width={354}
                  />
                  <Image
                    alt=""
                    aria-hidden="true"
                    className={cn('explore-journeys-frame-image')}
                    height={483}
                    sizes="457px"
                    src="/assets/decorative/explore-journeys-frame.webp"
                    unoptimized
                    width={456}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
