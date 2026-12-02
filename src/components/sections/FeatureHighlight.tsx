import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Container, Heading, Parallax, Prose, Stack } from '@/components/ui'
import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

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

/** Not `fill` — `.feature-highlight-right-wrap` hands sizing back to the `<img>` itself above 1512px. */
function RightPhoto({ entry }: { entry: SlotImageEntry }) {
  const desktop = resolveMedia(entry.image)
  const mobile = resolveMedia(entry.imageMobile) ?? desktop
  if (!desktop) return null

  return (
    <>
      <Image
        alt={desktop.alt}
        className="feature-highlight-right-img max-1023:hidden"
        height={402}
        src={desktop.url ?? ''}
        style={{ objectPosition: focalObjectPosition(desktop) }}
        unoptimized
        width={547}
      />
      {mobile && (
        <Image
          alt={mobile.alt}
          className="feature-highlight-right-img 1023:hidden"
          height={402}
          src={mobile.url ?? ''}
          style={{ objectPosition: focalObjectPosition(mobile) }}
          unoptimized
          width={547}
        />
      )}
    </>
  )
}

/** Not `fill` — position/size come entirely from `.feature-highlight-flower-img`'s absolute offsets. */
function FlowerPhoto({
  className,
  entry,
  forMobile = false,
}: {
  className: string
  entry: SlotImageEntry
  forMobile?: boolean
}) {
  const desktop = resolveMedia(entry.image)
  const mobile = resolveMedia(entry.imageMobile) ?? desktop
  const media = forMobile ? mobile : desktop
  if (!media) return null

  return (
    <Image
      alt={media.alt}
      aria-hidden="true"
      className={className}
      height={246}
      src={media.url ?? ''}
      unoptimized
      width={169}
    />
  )
}

export function FeatureHighlight({ sectionId, ...block }: BlockProps<'featureHighlight'>) {
  const showFlower = Boolean(block.hasFlowerAccent && block.flowerImage)
  const flower: SlotImageEntry | null = showFlower
    ? { image: block.flowerImage as number | Media, imageMobile: block.flowerImageMobile }
    : null

  const isOverlap = block.mobileVariant === 'overlap'
  const overlapMain = resolveMedia(block.rightImageMobile) ?? resolveMedia(block.rightImage)
  const overlapFrame = resolveMedia(block.leftImageMobile) ?? resolveMedia(block.leftImage)
  

  return (
    <Section autoId={sectionId} styling={block} className="general-padding">
      <Container className={cn(isOverlap ? 'px-0!' : '')}>
        <Stack
          className={cn(
            isOverlap ? '992:pl-110 992:pr-39' : '992:px-16 pl-28',
            'max-992:pr-0! mx-auto max-w-1600',
          )}
          direction="row"
        >
          <Stack
            className="flex-1"
            direction="row"
            gap={30}
            mobileDirection="col"
            mobileGap={isOverlap ? 49 : 40}
          >
            {isOverlap && overlapMain && overlapFrame && (
              <div className="feature-highlight-mobile-overlap 992:hidden">
                <div className="feature-highlight-mobile-overlap-media">
                  <Image
                    alt={overlapMain.alt}
                    className="feature-highlight-mobile-overlap-main-img"
                    fill
                    src={overlapMain.url ?? ''}
                    unoptimized
                  />
                </div>
                <div className="feature-highlight-mobile-overlap-frame">
                  <Image
                    alt={overlapFrame.alt}
                    className="feature-highlight-mobile-overlap-frame-img"
                    fill
                    src={overlapFrame.url ?? ''}
                    unoptimized
                  />
                </div>
              </div>
            )}

            <Parallax
              className={cn('feature-highlight-left-img relative', isOverlap && 'max-992:hidden')}
              speed={20}
            >
              <SlotPhoto
                className="horizontal-scroll-bg"
                entry={{ image: block.leftImage, imageMobile: block.leftImageMobile }}
                sizes="(max-width: 992px) 232px, 212px"
              />
              {flower && (
                <FlowerPhoto
                  className="feature-highlight-flower-img 992:hidden"
                  entry={flower}
                  forMobile
                />
              )}
            </Parallax>

            <Stack
              className={cn(isOverlap && 'max-992:pl-26', 'max-992:pr-28')}
              gap={24}
              mobileGap={21}
            >
              <Heading className="max-992:mb-3" level={2}>
                {block.heading}
              </Heading>
              {block.description && (
                <Prose className="992:max-w-353 1600:max-w-453 max-w-full whitespace-break-spaces" color="brand-light">
                  {block.description.split(/\n\s*\n/).filter(Boolean)}
                </Prose>
              )}
              {block.showCta && block.cta?.label && (
                <CMSButton
                  className={cn(isOverlap && 'max-992:mt-3', '992:mt-8 w-fit')}
                  color="brand"
                  data={block.cta}
                />
              )}
            </Stack>
          </Stack>

          <Stack align="end" className="feature-highlight-right flex-1">
            <div className="feature-highlight-right-wrap">
              <Parallax speed={20} className="size-full">
                <RightPhoto
                  entry={{ image: block.rightImage, imageMobile: block.rightImageMobile }}
                />
              </Parallax>

              {flower && (
                <Parallax speed={20}>
                  <FlowerPhoto className="feature-highlight-flower-img" entry={flower} />
                </Parallax>
              )}
            </div>
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
