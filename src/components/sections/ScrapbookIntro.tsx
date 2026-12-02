import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Parallax } from '@/components/ui'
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
  cover?: boolean
  /** SVG grain-filter id (see NoiseFilter below) to apply via CSS `filter: url(#id)`. */
  filterId?: string
}

/** Renders a slot's desktop/mobile image pair (imageMobile falls back to image when empty). */
function SlotPhoto({ entry, className, sizes, cover = true, filterId }: SlotPhotoProps) {
  const desktop = resolveMedia(entry.image)
  const mobile = resolveMedia(entry.imageMobile) ?? desktop
  if (!desktop) return null

  const filterStyle = filterId ? { filter: `url(#${filterId})` } : {}

  return (
    <>
      <Image
        alt={desktop.alt}
        className={cn(className, 'max-1023:hidden')}
        sizes={sizes}
        width={desktop.width}
        height={desktop.height}
        src={desktop.url ?? ''}
        style={{ ...(cover ? { objectPosition: focalObjectPosition(desktop) } : {}), ...filterStyle }}
        unoptimized
      />
      {mobile && (
        <Image
          alt={mobile.alt}
          className={cn(className, '1023:hidden')}
          width={mobile.width}
          height={mobile.height}
          sizes={sizes}
          src={mobile.url ?? ''}
          style={{ ...(cover ? { objectPosition: focalObjectPosition(mobile) } : {}), ...filterStyle }}
          unoptimized
        />
      )}
    </>
  )
}

interface NoiseFilterProps {
  id: string
  baseFrequency: string
  floodOpacity: string
}

/** Grain-texture SVG filter (matches the reference's `noiseFilter2`, given a unique id per
 *  instance instead of reusing the same id twice as the reference does). */
function NoiseFilter({ id, baseFrequency, floodOpacity }: NoiseFilterProps) {
  return (
    <svg height="0" style={{ position: 'absolute' }} width="0">
      <filter height="100%" id={id} width="100%" x="0%" y="0%">
        <feTurbulence
          baseFrequency={baseFrequency}
          id="noiseTurb"
          numOctaves="2"
          result="noise"
          stitchTiles="stitch"
          type="fractalNoise"
        />
        <feColorMatrix
          id="noiseMono"
          in="noise"
          result="monoNoise"
          type="matrix"
          values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0.33 0.33 0.33 0 0"
        />
        <feComponentTransfer id="noiseDensity" in="monoNoise" result="adjustedNoise">
          <feFuncA id="noiseDensityFunc" intercept="0" slope="0.85" type="linear" />
        </feComponentTransfer>
        <feFlood floodColor="#000000" floodOpacity={floodOpacity} id="noiseColor" result="tint" />
        <feComposite in="tint" in2="adjustedNoise" operator="in" result="coloredNoise" />
        <feBlend in="coloredNoise" in2="SourceGraphic" mode="normal" />
      </filter>
    </svg>
  )
}

export function ScrapbookIntro({ sectionId, ...block }: BlockProps<'scrapbook-intro'>) {
  const polaroid = block.group1[0]
  const portrait = block.group2[0]
  const [postcard, mask, flower] = block.group3
  const [stamp1, stamp2, sketch] = block.group4

  return (
    <Section autoId={sectionId} className="scrapbook-intro-section" styling={block}>
      <div className="scrapbook-intro-canvas">
        <div className="absolute inset-0 overflow-hidden mx-auto">
          {portrait && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-postcard')} speed={-16}>
              <SlotPhoto className="scrapbook-intro-photo-image" entry={portrait} sizes="226px" />
            </Parallax>
          )}

          {postcard && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-portrait')} speed={-10}>
              <Image
                alt=""
                aria-hidden="true"
                className="scrapbook-intro-photo-image"
                fill
                sizes="153px"
                src="/assets/decorative/scrapbook-intro-photo-frame.webp"
                unoptimized
              />
              <div className="scrapbook-intro-photo-mat">
                <NoiseFilter baseFrequency="1.2" floodOpacity="0.80" id="scrapbook-noise-portrait" />
                <SlotPhoto
                  className="scrapbook-intro-photo-image"
                  entry={postcard}
                  filterId="scrapbook-noise-portrait"
                  sizes="153px"
                />
              </div>
            </Parallax>
          )}

          {mask && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-mask')} speed={-12}>
              <Image
                alt=""
                aria-hidden="true"
                className="scrapbook-intro-photo-image"
                fill
                sizes="153px"
                src="/assets/decorative/scrapbook-intro-photo-frame.webp"
                unoptimized
              />
              <div className="scrapbook-intro-photo-mat">
                <NoiseFilter baseFrequency="1.48" floodOpacity="0.50" id="scrapbook-noise-mask" />
                <SlotPhoto
                  className="scrapbook-intro-photo-image"
                  entry={mask}
                  filterId="scrapbook-noise-mask"
                  sizes="153px"
                />
              </div>
            </Parallax>
          )}

          {flower && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-flower')} speed={-8}>
              <SlotPhoto
                className="scrapbook-intro-photo-contain-image"
                cover={false}
                entry={flower}
                sizes="215px"
              />
            </Parallax>
          )}

          {stamp1 && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-stamp-1')} speed={-8}>
              <SlotPhoto
                className="scrapbook-intro-photo-contain-image"
                cover={false}
                entry={stamp1}
                sizes="132px"
              />
            </Parallax>
          )}

          {stamp2 && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-stamp-2')} speed={-10}>
              <SlotPhoto
                className="scrapbook-intro-photo-contain-image"
                cover={false}
                entry={stamp2}
                sizes="117px"
              />
            </Parallax>
          )}

          {sketch && (
            <Parallax className={cn('scrapbook-intro-photo', 'scrapbook-intro-photo-sketch')} speed={-14}>
              <Image
                alt=""
                aria-hidden="true"
                className="scrapbook-intro-photo-image"
                fill
                sizes="317px"
                src="/assets/decorative/scrapbook-intro-photo-sketch-frame.webp"
                unoptimized
              />
              <SlotPhoto
                className="scrapbook-intro-photo-sketch-image"
                cover={false}
                entry={sketch}
                sizes="317px"
              />
            </Parallax>
          )}
        </div>

        {polaroid && (
          <Parallax className="scrapbook-intro-photo-polaroid" speed={-12}>
            <Image
              alt=""
              aria-hidden="true"
              className="scrapbook-intro-photo-polaroid-bg"
              fill
              sizes="326px"
              src="/assets/decorative/scrapbook-intro-pattern1.webp"
              unoptimized
            />
            <SlotPhoto
              className="scrapbook-intro-photo-polaroid-photo"
              entry={polaroid}
              sizes="239px"
            />
          </Parallax>
        )}

        <div className="scrapbook-intro-content">
          <p className="scrapbook-intro-text">{block.intro}</p>

          <CMSButton className="scrapbook-intro-cta" color="brand" data={block.cta} />
        </div>
      </div>
    </Section>
  )
}
