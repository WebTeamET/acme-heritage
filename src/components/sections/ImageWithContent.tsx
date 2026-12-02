import Image from 'next/image'

import { CMSButton, CMSLink, resolveHref } from '@/components/CMSLink'
import { Container, Heading, Parallax, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

export function ImageWithContent({ sectionId, ...block }: BlockProps<'imageWithContent'>) {
  const { image, imageMobile, heading, description, showCta, cta, altCta } = block
  const altCtaLabel = altCta?.label
  const photo = resolveMedia(image)
  const mobilePhoto = resolveMedia(imageMobile) ?? photo
  if (!photo) return null

  const paragraphs = (description ?? '').split('\n').filter(Boolean)
  const href = showCta && cta?.label ? resolveHref(cta) : null

  return (
    <Section
      autoId={sectionId}
      className="image-with-content-section general-padding 992:-mt-100! -mt-70! pt-0!"
      styling={block}
    >
      <Container variant="md">
        <Stack
          gap={70}
          mobileGap={69}
          mobileDirection="col"
          direction="row"
          className="max-992:px-8 items-start justify-center"
        >
          <div className="image-with-content-feature-media">
            <Parallax className="image-with-content-feature-photo" speed={20}>
              <Image
                alt={photo.alt}
                className="image-with-content-feature-image max-1023:hidden"
                fill
                sizes="(max-width: 992px) 173px, 433px"
                src={photo.url ?? ''}
                unoptimized
              />
              {mobilePhoto && (
                <Image
                  alt={mobilePhoto.alt}
                  className="image-with-content-feature-image 1023:hidden"
                  fill
                  sizes="(max-width: 992px) 173px, 433px"
                  src={mobilePhoto.url ?? ''}
                  unoptimized
                />
              )}
            </Parallax>
          </div>

          <Stack className="image-with-content-feature-content 992:mt-290" gap={32} mobileGap={24}>
            <Stack gap={24} mobileGap={24}>
              <Heading level={2}>{heading}</Heading>
              {paragraphs.length > 0 && <Prose color="brand-light" className='whitespace-break-spaces'>{description}</Prose>}
            </Stack>
            {href && (
              <Stack direction="row" gap={24} mobileGap={16} align="center">
                <CMSButton color="brand" data={cta} />
                {/* Optional pairing, e.g. "enquire" beside "Book your stay". See ContentIntro. */}
                {altCta && altCtaLabel && (
                  <CMSLink
                    className="image-with-content-alt-cta"
                    link={{ ...altCta, label: altCtaLabel }}
                  />
                )}
              </Stack>
            )}
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
