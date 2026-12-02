import Image from 'next/image'

import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function LayeredFeature({ sectionId, ...block }: BlockProps<'layeredFeature'>) {
  const { backImage, backImageMobile, frontImage, frontImageMobile, heading, items } = block
  const back = resolveMedia(backImage)
  const backMobile = resolveMedia(backImageMobile) ?? back
  const front = resolveMedia(frontImage)
  const frontMobile = resolveMedia(frontImageMobile) ?? front

  if (!back || !front) return null

  return (
    <Section autoId={sectionId} className="layered-feature-section general-padding" styling={block}>
      <Container variant="xl">
        <div className="layered-feature-inner">
          <div className="layered-feature-media">
            <div className="layered-feature-stack">
              <div className="layered-feature-card layered-feature-card--back">
                <Image
                  src={back.url ?? ''}
                  alt={back.alt}
                  fill
                  sizes="(max-width: 992px) 100vw, 48vw"
                  className="layered-feature-image max-1023:hidden"
                  unoptimized
                />
                {backMobile && (
                  <Image
                    src={backMobile.url ?? ''}
                    alt={backMobile.alt}
                    fill
                    sizes="(max-width: 992px) 100vw, 48vw"
                    className="layered-feature-image 1023:hidden"
                    unoptimized
                  />
                )}
              </div>
              <div className="layered-feature-card layered-feature-card--front">
                <Image
                  src={front.url ?? ''}
                  alt={front.alt}
                  fill
                  sizes="(max-width: 992px) 100vw, 48vw"
                  className="layered-feature-image max-1023:hidden"
                  unoptimized
                />
                {frontMobile && (
                  <Image
                    src={frontMobile.url ?? ''}
                    alt={frontMobile.alt}
                    fill
                    sizes="(max-width: 992px) 100vw, 48vw"
                    className="layered-feature-image 1023:hidden"
                    unoptimized
                  />
                )}
              </div>
            </div>
          </div>

          <div className="layered-feature-content">
            <Stack gap={32} mobileGap={32}>
              <Heading level={2} color="brand">
                {heading}
              </Heading>
              <Stack gap={32} mobileGap={24} direction="col" align="start">
                {(items ?? []).map((item, index) => (
                  <Stack key={item.id ?? index} gap={6} mobileGap={12}>
                    <Heading
                      level={3}
                      size={5}
                      color="brand"
                      uppercase={false}
                      className="capitalize"
                    >
                      {item.mode}
                    </Heading>
                    <Prose className="layered-feature-description" color="brand">
                      {item.description}
                    </Prose>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </div>
        </div>
      </Container>
    </Section>
  )
}
