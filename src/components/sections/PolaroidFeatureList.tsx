import Image from 'next/image'

import { Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function PolaroidFeatureList({ sectionId, ...block }: BlockProps<'polaroidFeatureList'>) {
  const { image, caption, heading, description, items } = block
  const photo = resolveMedia(image)

  if (!photo) return null

  return (
    <Section
      autoId={sectionId}
      className="national-happiness-section general-padding"
      styling={block}
    >
      <Container variant="xl">
        <Stack
          align="center"
          className="max-1366:gap-50! mx-auto max-w-1920"
          direction="row"
          gap={86}
        >
          <div className="max-992:hidden flex-1">
            <div className="national-happiness-image-block">
              <div className="national-happiness-frame-wrap">
                <div className="national-happiness-photo-wrap">
                  <Image
                    alt={photo.alt}
                    className="national-happiness-photo-image"
                    fill
                    sizes="516px"
                    src={photo.url ?? ''}
                    unoptimized
                  />
                </div>
                <Image
                  alt=""
                  aria-hidden="true"
                  className="national-happiness-frame-image"
                  fill
                  sizes="516px"
                  src="/assets/decorative/national-happiness-frame-img.webp"
                  unoptimized
                />
              </div>
            </div>
          </div>

          <Stack className="flex-1" gap={64} mobileGap={64}>
            <Stack gap={32}>
              {caption && (
                <div className="pre-heading">
                  <span>{caption}</span>
                </div>
              )}
              <Heading size={2}>{heading}</Heading>
              {description && <Prose color="brand-light">{description}</Prose>}
            </Stack>

            {items?.length ? (
              <Stack gap={24}>
                {items.map((item, index) => (
                  <Stack gap={9} key={item.id ?? index} mobileGap={12}>
                    <Heading size={5} uppercase={false} className="capitalize">
                      {item.title}
                    </Heading>
                    <Prose color="brand-light">{item.description}</Prose>
                  </Stack>
                ))}
              </Stack>
            ) : null}
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
