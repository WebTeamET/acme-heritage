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

export function ContentHighlight({ sectionId, ...block }: BlockProps<'contentHighlight'>) {
  const accent: SlotImageEntry = { image: block.accentImage, imageMobile: block.accentImageMobile }

  return (
    <Section autoId={sectionId} className="content-highlight-section general-padding" styling={block}>
      <Container>
        <div className="content-highlight-layout">
          <Parallax className="content-highlight-photo" speed={20}>
            <SlotPhoto
              className="content-highlight-photo-image"
              entry={{ image: block.mainImage, imageMobile: block.mainImageMobile }}
              sizes="(max-width: 992px) 282px, 614px"
            />
          </Parallax>

          <div className="content-highlight-body">
            <div className="content-highlight-cluster">
              <Parallax className="content-highlight-mini" speed={20}>
                <SlotPhoto className="content-highlight-mini-image" entry={accent} sizes="(max-width: 992px) 130px, 258px" />
              </Parallax>

              <Parallax className="content-highlight-card" speed={16}>
                <SlotPhoto className="content-highlight-card-image" entry={accent} sizes="(max-width: 992px) 136px, 270px" />
              </Parallax>
            </div>

            <Stack className="content-highlight-content" gap={32} mobileGap={24}>
              <Stack gap={24} mobileGap={16}>
                <Heading level={2}>{block.heading}</Heading>
                {block.description && <Prose color="brand-light">{block.description}</Prose>}
              </Stack>
              <div>
                <CMSButton
                  className="content-highlight-cta-outlined"
                  color="brand"
                  data={{ ...block.cta, enableMobileStyling: false, style: 'outline' }}
                />
                <CMSButton
                  className="content-highlight-cta-link"
                  color="brand"
                  data={{ ...block.cta, enableMobileStyling: false, style: 'text' }}
                />
              </div>
            </Stack>
          </div>
        </div>
      </Container>
    </Section>
  )
}
