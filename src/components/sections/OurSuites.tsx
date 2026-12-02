'use client'

import { useState } from 'react'
import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function OurSuites({ sectionId, ...block }: BlockProps<'ourSuites'>) {
  const suites = (block.suites ?? [])
    .map((suite) => {
      const image = resolveMedia(suite.image)
      if (!image) return null
      const imageMobile = resolveMedia(suite.imageMobile) ?? image
      return { ...suite, image, imageMobile }
    })
    .filter((suite): suite is NonNullable<typeof suite> => Boolean(suite))

  const years = suites[0]?.rates?.map((rate) => rate.year).filter(Boolean) ?? []
  const [activeYear, setActiveYear] = useState(years[0])

  if (!suites.length) return null

  return (
    <Section autoId={sectionId} className="our-suites-section general-padding" styling={block}>
      <Container variant="lg">
        {years.length > 0 && (
          <div className="our-suites-years" role="tablist">
            {years.map((year) => {
              const isActive = year === activeYear
              return (
                <button
                  key={year}
                  aria-label={`Show ${year} rates`}
                  aria-selected={isActive}
                  className={cn(
                    'our-suites-year',
                    isActive ? 'our-suites-year--active' : 'our-suites-year--inactive',
                  )}
                  onClick={() => setActiveYear(year)}
                  role="tab"
                  type="button"
                >
                  {year}
                </button>
              )
            })}
          </div>
        )}

        <div className="our-suites-grid">
          {suites.map((suite, index) => {
            const rate = suite.rates?.find((r) => r.year === activeYear) ?? suite.rates?.[0]
            const buttons = suite.buttons ?? []

            return (
              <div key={suite.id ?? index} className="our-suites-card">
                <div className="our-suites-image">
                  <Image
                    alt={suite.image.alt}
                    className="our-suites-image-photo max-1023:hidden"
                    fill
                    sizes="(max-width: 992px) 100vw, 371px"
                    src={suite.image.url ?? ''}
                    unoptimized
                  />
                  {suite.imageMobile && (
                    <Image
                      alt={suite.imageMobile.alt}
                      className="our-suites-image-photo 1023:hidden"
                      fill
                      sizes="(max-width: 992px) 100vw, 371px"
                      src={suite.imageMobile.url ?? ''}
                      unoptimized
                    />
                  )}
                </div>

                <Heading className="our-suites-name" level={3}>
                  {suite.name}
                </Heading>

                {suite.description && (
                  <Prose className="our-suites-description" color="brand-light">
                    {suite.description}
                  </Prose>
                )}

                {rate && (
                  <>
                    <span className="our-suites-price">From {rate.price}</span>
                    <span className="our-suites-price-note">per person per night</span>
                  </>
                )}

                {buttons.length > 0 && (
                  <div className="our-suites-buttons">
                    {buttons.map((button) => (
                      <CMSButton key={button.id} data={button} />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
