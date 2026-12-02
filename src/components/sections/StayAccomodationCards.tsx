import Image from 'next/image'
import Link from 'next/link'

import { Carousel } from '@/components/Carousel'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Stay } from '@/payload-types'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

const ILLUSTRATION_CLASSES = [
  'accommodation-cards-element--feather',
  'accommodation-cards-element--flower',
  'accommodation-cards-element--fern',
]

export function StayAccomodationCards({ sectionId, ...block }: BlockProps<'stayAccomodationCards'>) {
  const stays = block.stays.filter((stay): stay is Stay => typeof stay === 'object')
  if (!stays.length) return null

  return (
    <Section autoId={sectionId} className="accommodation-cards-section general-padding" styling={block}>
      <svg height="0" style={{ position: 'absolute' }} width="0">
        <filter height="100%" id="noiseFilter" width="100%" x="0%" y="0%">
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
            <feFuncA id="noiseDensityFunc" intercept="0" slope="0.65" type="linear" />
          </feComponentTransfer>
          <feFlood floodColor="#000000" floodOpacity="0.84" id="noiseColor" result="tint" />
          <feComposite id="noiseComposite" in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
          <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
        </filter>
      </svg>
      <Container className="max-992:px-0">
        <Carousel
          className="accommodation-cards-viewport"
          options={{
            align: 'start',
            loop: false,
            watchDrag: stays.length > 3,
            breakpoints: {
              '(max-width: 992px)': {
                align: 'center',
                loop: true,
                watchDrag: true,
              },
            },
          }}
          slideClassName="accommodation-cards-slide"
          trackClassName="accommodation-cards-track"
        >
          {stays.map((stay, index) => {
            const backgroundImage = resolveMedia(stay.featureCard?.backgroundImage)
            const backgroundImageMobile = resolveMedia(stay.featureCard?.backgroundImageMobile) ?? backgroundImage
            const decorativeImage = resolveMedia(stay.featureCard?.decorativeImage)
            const decorativeImageMobile = resolveMedia(stay.featureCard?.decorativeImageMobile) ?? decorativeImage
            const details = (stay.featureCard?.keyFeatures ?? [])
              .map((feature) => feature.key)
              .filter(Boolean)
              .join('  |  ')

            const content = (
              <>
                <div className="accommodation-cards-bg">
                  {backgroundImage?.url && (
                    <Image
                      alt={stay.name}
                      className="accommodation-cards-bg-image max-992:hidden"
                      fill
                      src={backgroundImage.url}
                      style={{ filter: 'url(#noiseFilter)' }}
                      unoptimized
                    />
                  )}
                  {backgroundImageMobile?.url && (
                    <Image
                      alt={stay.name}
                      className="accommodation-cards-bg-image 992:hidden"
                      fill
                      src={backgroundImageMobile.url}
                      style={{ filter: 'url(#noiseFilter)' }}
                      unoptimized
                    />
                  )}
                </div>

                <div className="accommodation-cards-overlay">
                  <div className="accommodation-cards-label">
                    <Image
                      alt=""
                      aria-hidden="true"
                      className="accommodation-cards-label-bg"
                      fill
                      src="/assets/backgrounds/accomodation-card-label-bg.webp"
                      unoptimized
                    />

                    {decorativeImage?.url && (
                      <div className={cn('accommodation-cards-element', ILLUSTRATION_CLASSES[index % 3])}>
                        <Image
                          alt=""
                          aria-hidden="true"
                          className="accommodation-cards-element-image max-992:hidden"
                          height={0}
                          sizes="15vw"
                          src={decorativeImage.url}
                          unoptimized
                          width={0}
                        />
                        {decorativeImageMobile?.url && (
                          <Image
                            alt=""
                            aria-hidden="true"
                            className="accommodation-cards-element-image 992:hidden"
                            height={0}
                            sizes="40vw"
                            src={decorativeImageMobile.url}
                            unoptimized
                            width={0}
                          />
                        )}
                      </div>
                    )}

                    <Stack direction="col" gap={2} mobileGap={2}>
                      <Heading color="brand" level={4} size={6} uppercase>
                        {stay.name}
                      </Heading>
                      {details && <Prose color="brand" font='display'>{details}</Prose>}
                    </Stack>
                  </div>
                </div>
              </>
            )

            // Each card opens its stay's page; a stay without a slug has no page, so its card stays inert.
            return stay.slug ? (
              <Link
                aria-label={`Discover the ${stay.name}`}
                className="accommodation-cards-card"
                href={`/stay/${stay.slug}/`}
                key={stay.id}
              >
                {content}
              </Link>
            ) : (
              <div className="accommodation-cards-card" key={stay.id}>
                {content}
              </div>
            )
          })}
        </Carousel>
      </Container>
    </Section>
  )
}
