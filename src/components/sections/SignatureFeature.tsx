import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Parallax, Prose, Stack } from '@/components/ui'
import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

interface SlotImageEntry {
  image: number | Media
  imageMobile?: (number | null) | Media
}

interface SlotPhotoProps {
  entry: SlotImageEntry
  className: string
  sizes: string
}

function SlotPhoto({ entry, className, sizes }: SlotPhotoProps) {
  const desktop = resolveMedia(entry.image)
  const mobile = resolveMedia(entry.imageMobile) ?? desktop
  if (!desktop) return null

  return (
    <>
      <Image
        alt={desktop.alt}
        className={cn(className, 'max-1023:hidden')}
        fill
        sizes={sizes}
        src={desktop.url ?? ''}
        style={{ objectPosition: focalObjectPosition(desktop) }}
        unoptimized
      />
      {mobile && (
        <Image
          alt={mobile.alt}
          className={cn(className, '1023:hidden')}
          fill
          sizes={sizes}
          src={mobile.url ?? ''}
          style={{ objectPosition: focalObjectPosition(mobile) }}
          unoptimized
        />
      )}
    </>
  )
}

export function SignatureFeature({ sectionId, ...block }: BlockProps<'signatureFeature'>) {
  const [mini, card] = block.accentImages ?? []

  return (
    <Section
      autoId={sectionId}
      className="signature-feature-section general-padding 992:-mt-100"
      styling={block}
    >
      <Container>
        <div className="signature-feature-layout">
          <div className="signature-feature-media">
            <Parallax className="signature-feature-photo" speed={20}>
              <SlotPhoto
                className="signature-feature-photo-image"
                entry={{ image: block.mainImage, imageMobile: block.mainImageMobile }}
                sizes="(max-width: 992px) 173px, 433px"
              />
            </Parallax>

            <div className="signature-feature-cluster">
              {mini && (
                <Parallax className="signature-feature-mini" speed={28}>
                  <SlotPhoto
                    className="signature-feature-mini-image"
                    entry={mini}
                    sizes="(max-width: 992px) 61px, 152px"
                  />
                </Parallax>
              )}

              {card && (
                <Parallax className="signature-feature-card" speed={24}>
                  <SlotPhoto
                    className="signature-feature-card-image"
                    entry={card}
                    sizes="(max-width: 992px) 34px, 84px"
                  />
                </Parallax>
              )}
            </div>
          </div>

          <Stack className="signature-feature-content 992:mt-285" gap={32} mobileGap={24}>
            <Stack gap={24} mobileGap={16}>
              <Heading level={2}>{block.heading}</Heading>
              {block.description && <Prose color="brand-light">{block.description}</Prose>}
            </Stack>

            <div>
              {/* Rendered twice (desktop outlined / mobile text), so the field's own
                  enableMobileStyling toggle is neutralized here — the swap is handled by the
                  two calls + their CSS visibility classes instead. */}
              <CMSButton
                className="signature-feature-cta-outlined"
                color="brand"
                data={{ ...block.cta, enableMobileStyling: false, style: 'outline' }}
              />
              <CMSButton
                className="signature-feature-cta-link"
                color="brand"
                data={{ ...block.cta, enableMobileStyling: false, style: 'text' }}
              />
            </div>
          </Stack>
        </div>
      </Container>
    </Section>
  )
}
