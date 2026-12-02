import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function MosaicFeature({ sectionId, ...block }: BlockProps<'mosaicFeature'>) {
  const { photos, mobilePhoto, heading, description, cta } = block
  const desktopPhotos = (photos ?? [])
    .map((entry) => resolveMedia(entry.image))
    .filter((media): media is NonNullable<typeof media> => Boolean(media))
  const mobile = resolveMedia(mobilePhoto)

  if (!desktopPhotos.length) return null

  return (
    <Section autoId={sectionId} className="mosaic-feature-section general-padding bg-white" styling={block}>
      <Container className="992:px-13!" variant="md">
        <div className="mosaic-feature-inner">
          <div className="mosaic-feature-polaroids max-992:hidden!">
            {desktopPhotos.map((photo, index) => (
              <div key={photo.id ?? index} className="mosaic-feature-polaroid">
                <Image
                  src="/assets/decorative/scrapbook-intro-pattern1.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  className="mosaic-feature-frame"
                  unoptimized
                />
                <div className="mosaic-feature-photo-wrap">
                  <Image
                    src={photo.url ?? ''}
                    alt={photo.alt}
                    fill
                    className="mosaic-feature-photo object-cover"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>

          {mobile && (
            <div className="mosaic-feature-polaroids mosaic-feature-polaroids-mobile 992:hidden!">
              <div className="mosaic-feature-polaroid">
                <Image
                  src="/assets/decorative/scrapbook-intro-pattern1-mobile.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  className="mosaic-feature-frame"
                  unoptimized
                />
                <div className="mosaic-feature-photo-wrap">
                  <Image
                    src={mobile.url ?? ''}
                    alt={mobile.alt}
                    fill
                    className="mosaic-feature-photo object-cover"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          )}

          <Stack gap={32} mobileGap={24} direction="col" className="mosaic-feature-content">
            <Heading level={2} color="brand">
              {heading}
            </Heading>
            {description && (
              <Prose color="brand" className="mosaic-feature-description">
                {description}
              </Prose>
            )}
            {cta?.label && <CMSButton className="w-fit" color="brand" data={cta} />}
          </Stack>
        </div>
      </Container>
    </Section>
  )
}
