import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import type { Media } from '@/payload-types'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

/** Renders the same photo twice — desktop and mobile crop swapped by breakpoint — for one polaroid layer. */
function LayeredPhoto({
  photo,
  photoMobile,
  className,
}: {
  photo: Media
  photoMobile: Media
  className: string
}) {
  return (
    <>
      <Image
        src={photo.url ?? ''}
        alt={photo.alt}
        fill
        unoptimized
        className={`${className} max-767:hidden`}
      />
      <Image
        src={photoMobile.url ?? ''}
        alt={photoMobile.alt}
        fill
        unoptimized
        className={`${className} 767:hidden`}
      />
    </>
  )
}

export function LayeredMediaContent({ sectionId, ...block }: BlockProps<'layeredMediaContent'>) {
  const { heading, includedItems, price, cta, media } = block
  const bottomPhoto = resolveMedia(media.bottomImage)
  const bottomPhotoMobile = resolveMedia(media.bottomImageMobile) ?? bottomPhoto
  const photo = resolveMedia(media.image)
  const photoMobile = resolveMedia(media.imageMobile) ?? photo
  if (!bottomPhoto || !bottomPhotoMobile || !photo || !photoMobile) return null

  return (
    <Section
      autoId={sectionId}
      styling={block}
      className="layered-media-content-section general-padding bg-ink-dark overflow-hidden"
    >
      <div className="layered-media-content-inner mx-auto max-w-1440">
        <div className="layered-media-content-text">
          <Stack direction="col" gap={32} mobileGap={22}>
            <Heading level={2} color="white" uppercase>
              {heading}
            </Heading>
            <Stack
              direction="col"
              gap={25}
              mobileGap={24}
              className="layered-media-content-includes-block"
            >
              <Prose color="white" className="layered-media-content-list">
                <ul>
                  {(includedItems ?? []).map((entry, index) => (
                    <li key={entry.id ?? index}>{entry.item}</li>
                  ))}
                </ul>
              </Prose>
              {(price?.amount || price?.perPersonNote || price?.exclusionsNote) && (
                <Stack
                  direction="col"
                  align="start"
                  gap={6}
                  mobileGap={5}
                  className="layered-media-content-price-block"
                >
                  {price?.amount && (
                    <Heading
                      level={4}
                      uppercase={false}
                      color="white"
                      className="layered-media-content-price"
                    >
                      {[price.prefix, price.amount].filter(Boolean).join(' ')}
                    </Heading>
                  )}
                  <div>
                    {[price?.perPersonNote, price?.exclusionsNote].filter(Boolean).map((note) => (
                      <Prose
                        key={note}
                        font="display"
                        color="white"
                        className="layered-media-content-price-note"
                      >
                        {note}
                      </Prose>
                    ))}
                  </div>
                </Stack>
              )}
            </Stack>
            {cta?.label && (
              <div className="layered-media-content-cta">
                <CMSButton color="white" data={cta} />
              </div>
            )}
          </Stack>
        </div>
        <div className="layered-media-content-visual">
          <div className="layered-media-content-visual-inner max-992:flex-col-reverse 992:items-center 992:max-w-728 flex w-full">
            {block.media.annotation && (
              <div className="layered-media-content-handwritten-wrap" aria-hidden="true">
                <div className="handwritten-wrap-inner">
                  <p
                    className="layered-media-content-handwritten-text"
                    style={{ filter: 'url(#layeredHandwrittenTexture)' }}
                  >
                    {block.media.annotation}
                  </p>
                  <svg width="0" height="0" style={{ position: 'absolute' }}>
                    <filter
                      id="layeredHandwrittenTexture"
                      x="-30%"
                      y="-30%"
                      width="160%"
                      height="160%"
                    >
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="1.4"
                        numOctaves="2"
                        seed="4"
                        result="noise"
                      />
                      <feGaussianBlur in="noise" stdDeviation="0.5" result="softNoise" />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="softNoise"
                        scale="1.2"
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                    </filter>
                  </svg>
                  <Image
                    src="/assets/icons/pointed-arrow.svg"
                    alt=""
                    aria-hidden="true"
                    width={171}
                    height={33}
                    className="layered-media-content-arrow object-contain"
                    unoptimized
                  />
                </div>
              </div>
            )}
            <div className="layered-media-content-stack">
              <div className="layered-media-content-mid-wrap">
                <div className="layered-media-content-mid-frame">
                  <Image
                    src="/assets/decorative/suite-detail-polaroid.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="layered-media-content-mid-frame-image"
                    unoptimized
                  />
                  <div className="layered-media-content-mid-photo-wrap">
                    <LayeredPhoto
                      photo={bottomPhoto}
                      photoMobile={bottomPhotoMobile}
                      className="layered-media-content-photo-image"
                    />
                  </div>
                </div>
              </div>
              <div className="layered-media-content-border-wrap">
                <div className="layered-media-content-border-frame">
                  <LayeredPhoto
                    photo={bottomPhoto}
                    photoMobile={bottomPhotoMobile}
                    className="layered-media-content-border-photo"
                  />
                </div>
              </div>
              <div className="layered-media-content-front-wrap">
                <div className="layered-media-content-front-frame">
                  <Image
                    src="/assets/decorative/suite-detail-polaroid.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="layered-media-content-front-frame-image"
                    unoptimized
                  />
                  <div className="layered-media-content-front-photo-wrap">
                    <LayeredPhoto
                      photo={photo}
                      photoMobile={photoMobile}
                      className="layered-media-content-photo-image"
                    />
                  </div>
                </div>
              </div>
              <div className="layered-media-content-pin-wrap">
                <Image
                  src="/assets/decorative/suite-detail-pin.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  className="layered-media-content-pin-image"
                  unoptimized
                />
              </div>
              {media.caption && (
                <p
                  className="layered-media-content-caption"
                  style={{ filter: 'url(#layeredHandwrittenTexture)' }}
                >
                  {media.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
