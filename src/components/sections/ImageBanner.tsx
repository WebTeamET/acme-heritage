import Image from 'next/image'

import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ImageBanner({ sectionId, ...block }: BlockProps<'imageBanner'>) {
  const desktop = resolveMedia(block.image)
  const mobile = resolveMedia(block.imageMobile) ?? desktop
  if (!desktop) return null

  const isHeroBanner = block.variant === 'hero-banner'

  return (
    <Section
      autoId={sectionId}
      className={cn('image-banner', isHeroBanner ? 'image-banner-hero-banner' : 'image-banner-default')}
      styling={block}
    >
      <Image
        alt={desktop.alt}
        className="hero-media max-1023:hidden"
        fill
        priority
        sizes="100vw"
        src={desktop.url ?? ''}
        style={{ objectPosition: focalObjectPosition(desktop) }}
        unoptimized
      />
      {mobile && (
        <Image
          alt={mobile.alt}
          className="hero-media 1023:hidden"
          fill
          priority
          sizes="100vw"
          src={mobile.url ?? ''}
          style={{ objectPosition: focalObjectPosition(mobile) }}
          unoptimized
        />
      )}

      {isHeroBanner && <div className="hero-overlay" />}
    </Section>
  )
}
