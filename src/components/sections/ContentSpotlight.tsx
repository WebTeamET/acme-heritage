import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ContentSpotlight({ sectionId, ...block }: BlockProps<'contentSpotlight'>) {
  const { image, imageMobile, heading, description, cta } = block
  const photo = resolveMedia(image)
  const mobilePhoto = resolveMedia(imageMobile) ?? photo
  if (!photo) return null

  return (
    <Section autoId={sectionId} className="content-spotlight-section general-padding" styling={block}>
      <Container className="max-992:px-6">
        <div className="content-spotlight-inner">
          <div className="content-spotlight-image-wrap">
            <Image
              src={photo.url ?? ''}
              alt={photo.alt}
              fill
              className="content-spotlight-image max-1023:hidden"
              unoptimized
            />
            {mobilePhoto && (
              <Image
                src={mobilePhoto.url ?? ''}
                alt={mobilePhoto.alt}
                fill
                className="content-spotlight-image 1023:hidden"
                unoptimized
              />
            )}
          </div>
          <Stack
            direction="row"
            justify="between"
            mobileDirection="col"
            gap={24}
            mobileGap={24}
            align="center"
            className="content-spotlight-content max-992:items-start"
          >
            <Stack direction="col" gap={24} mobileGap={24} align="start" className="content-spotlight-text">
              <Heading level={2} color="brand">
                {heading}
              </Heading>
              {description && (
                <Prose color="brand" className="content-spotlight-description">
                  {description}
                </Prose>
              )}
            </Stack>
            {cta?.label && (
              <div className="content-spotlight-cta">
                <CMSButton color="brand" data={cta} />
              </div>
            )}
          </Stack>
        </div>
      </Container>
    </Section>
  )
}
