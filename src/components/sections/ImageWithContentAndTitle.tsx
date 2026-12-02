import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Parallax, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import Image from 'next/image'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ImageWithContentAndTitle({
  sectionId,
  ...block
}: BlockProps<'imageWithContentAndTitle'>) {
  const { category, title, price, metaPlacement, meta, description, cta, showImageOnMobile } = block
  const image = resolveMedia(block.image)
  const imageMobile = resolveMedia(block.imageMobile) ?? image
  if (!image) return null

  const metaLines = meta ?? []
  const metaBlock = metaLines.length > 0 && (
    <span className="image-with-content-and-title-meta">
      {metaLines.map((item, index) => (
        <span key={item.id ?? index}>
          {index > 0 && <span className="image-with-content-and-title-meta-dot">.</span>}
          {item.text}
        </span>
      ))}
    </span>
  )

  return (
    <Section
      autoId={sectionId}
      className={cn('image-with-content-and-title-section general-padding 992:-mt-50!',showImageOnMobile ? '-mt-30!' : '' ,'pt-0!')}
      styling={block}
    >
      <Container variant="lg">
        <Stack
          gap={41}
          mobileGap={30}
          mobileDirection="col"
          direction="row"
          className="992:items-start image-with-content-and-title-container mx-auto max-w-1440 items-center"
        >
          <div
            className={cn(
              'image-with-content-and-title-feature-media',
              !showImageOnMobile && 'max-1023:hidden!',
            )}
          >
            <Parallax className="image-with-content-and-title-feature-photo" speed={20}>
              <Image
                alt={image.alt}
                className="image-with-content-and-title-feature-image max-1023:hidden"
                fill
                sizes="(max-width: 992px) 368px, 667px"
                src={image.url ?? ''}
                unoptimized
              />
              {imageMobile && (
                <Image
                  alt={imageMobile.alt}
                  className="image-with-content-and-title-feature-image 1023:hidden"
                  fill
                  sizes="(max-width: 992px) 368px, 667px"
                  src={imageMobile.url ?? ''}
                  unoptimized
                />
              )}
            </Parallax>
          </div>

          <Stack className={cn("image-with-content-and-title-feature-content", showImageOnMobile ? '' : 'mt-32')} gap={12} mobileGap={6}>
            <span className="image-with-content-and-title-category">{category}</span>

            <Heading level={2}>{title}</Heading>

            {(price || (metaPlacement === 'price' && metaBlock)) && (
              <Stack gap={9} mobileGap={6}>
                {price && <span className="image-with-content-and-title-price">{price}</span>}
                {metaPlacement === 'price' && metaBlock}
              </Stack>
            )}

            <Prose
              className="image-with-content-and-title-description max-992:mt-14 w-full max-w-none"
              color="brand"
            >
              {description}
            </Prose>

            {metaPlacement === 'description' && metaBlock && (
              <div className="font-display mt-12">{metaBlock}</div>
            )}

            {cta?.label && (
              <div className="992:mt-20 mt-18">
                <CMSButton
                  color="brand"
                  data={cta}
                  className="image-with-content-and-title-cta-outlined"
                />
              </div>
            )}
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
