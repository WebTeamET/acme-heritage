import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function FeatureStory({ sectionId, ...block }: BlockProps<'featureStory'>) {
  const { image, imageMobile, heading, description, cta } = block
  const photo = resolveMedia(image)
  const mobilePhoto = resolveMedia(imageMobile) ?? photo
  if (!photo) return null

  return (
    <Section autoId={sectionId} className="feature-story-section general-padding bg-white" styling={block}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="featureStoryNoiseFilter" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" stitchTiles="stitch" result="noise" />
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
            <feFuncA type="linear" slope="1" intercept="0" />
          </feComponentTransfer>
          <feFlood floodColor="#000000" floodOpacity="0.03" result="tint" />
          <feComposite in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
          <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
        </filter>
      </svg>
      <Container variant="xl">
        <div className="feature-story-layout">
          <div className="feature-story-media">
            <div className="feature-story-polaroid feature-story-polaroid-back">
              <Image
                src="/assets/backgrounds/feature-story-image-bg.webp"
                alt=""
                aria-hidden="true"
                fill
                className="feature-story-frame"
                unoptimized
              />
              <div className="feature-story-photo-wrap">
                <Image
                  src={photo.url ?? ''}
                  alt={photo.alt}
                  fill
                  className="feature-story-photo object-cover max-1023:hidden"
                  style={{ filter: 'url(#featureStoryNoiseFilter)' }}
                  unoptimized
                />
                {mobilePhoto && (
                  <Image
                    src={mobilePhoto.url ?? ''}
                    alt={mobilePhoto.alt}
                    fill
                    className="feature-story-photo object-cover 1023:hidden"
                    style={{ filter: 'url(#featureStoryNoiseFilter)' }}
                    unoptimized
                  />
                )}
              </div>
            </div>
            <div className="feature-story-polaroid feature-story-polaroid-front">
              <Image
                src="/assets/backgrounds/feature-story-image-bg.webp"
                alt=""
                aria-hidden="true"
                fill
                className="feature-story-frame"
                unoptimized
              />
              <div className="feature-story-photo-wrap">
                <Image
                  src={photo.url ?? ''}
                  alt={photo.alt}
                  fill
                  className="feature-story-photo object-cover max-1023:hidden"
                  style={{ filter: 'url(#featureStoryNoiseFilter)' }}
                  unoptimized
                />
                {mobilePhoto && (
                  <Image
                    src={mobilePhoto.url ?? ''}
                    alt={mobilePhoto.alt}
                    fill
                    className="feature-story-photo object-cover 1023:hidden"
                    style={{ filter: 'url(#featureStoryNoiseFilter)' }}
                    unoptimized
                  />
                )}
              </div>
            </div>
          </div>

          <Stack gap={32} mobileGap={24} className="feature-story-content">
            <Heading level={2}>{heading}</Heading>
            {description && <Prose color="brand">{description}</Prose>}
            {cta?.label && <CMSButton className="w-fit" color="brand" data={cta} />}
          </Stack>
        </div>
      </Container>
    </Section>
  )
}
