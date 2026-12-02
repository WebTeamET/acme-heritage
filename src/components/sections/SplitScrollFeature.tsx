import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

interface ResponsivePhotoProps {
  desktop: Media | null
  mobile: Media | null
  className: string
  sizes: string
}

/** Fill photo pair — desktop hidden below 992, mobile (falling back to desktop) hidden at/above it. */
function ResponsivePhoto({ desktop, mobile, className, sizes }: ResponsivePhotoProps) {
  if (!desktop) return null
  const mobilePhoto = mobile ?? desktop

  return (
    <>
      <Image
        alt={desktop.alt}
        className={cn(className, 'max-992:hidden')}
        fill
        sizes={sizes}
        src={desktop.url ?? ''}
        unoptimized
      />
      <Image
        alt={mobilePhoto.alt}
        className={cn(className, '992:hidden')}
        fill
        sizes={sizes}
        src={mobilePhoto.url ?? ''}
        unoptimized
      />
    </>
  )
}

export function SplitScrollFeature({ sectionId, ...block }: BlockProps<'splitScrollFeature'>) {
  const { panelImage, panelImageMobile, items } = block
  const panel = resolveMedia(panelImage)
  const panelMobile = resolveMedia(panelImageMobile)

  if (!panel) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('split-scroll-feature-section')}
      styling={block}
    >
      <div className="split-scroll-feature-left">
        <div className="split-scroll-feature-full-image-left">
          <Image
            alt={panel.alt}
            className="split-scroll-feature-left-image"
            fill
            sizes="43vw"
            src={panel.url ?? ''}
            unoptimized
          />
        </div>
      </div>
      <div className="split-scroll-feature-right">
        <div className="split-scroll-feature-panel-image max-992:hidden">
          <div className="split-scroll-feature-full-image-right">
            <Image
              alt={panel.alt}
              className="split-scroll-feature-panel-photo"
              fill
              sizes="57vw"
              src={panel.url ?? ''}
              unoptimized
            />
          </div>
        </div>
        <div className="split-scroll-feature-mobile-image-wrap 992:hidden">
          <Image
            alt={(panelMobile ?? panel).alt}
            className="split-scroll-feature-mobile-image object-cover"
            fill
            sizes="100vw"
            src={(panelMobile ?? panel).url ?? ''}
            unoptimized
          />
        </div>
        <div className="split-scroll-feature-cards">
          {items?.map((item, index) => {
            const image = resolveMedia(item.image)
            const imageMobile = resolveMedia(item.imageMobile)
            const href = item.cta?.label ? resolveHref(item.cta) : null

            return (
              <div key={item.id ?? index} className="split-scroll-feature-card">
                <div className="split-scroll-feature-card-image-wrap">
                  <ResponsivePhoto
                    className="split-scroll-feature-card-image object-cover"
                    desktop={image}
                    mobile={imageMobile}
                    sizes="(max-width: 992px) 100vw, 586px"
                  />
                </div>
                <div
                  className={cn(
                    'split-scroll-feature-card-body',
                    item.subheading && 'split-scroll-feature-card-body--subheading',
                  )}
                >
                  {item.subheading && (
                    <div className="split-scroll-feature-card-subheading">
                      <Heading className="capitalize" level={4} uppercase={false}>
                        {item.subheading}
                      </Heading>
                    </div>
                  )}
                  <Stack
                    align="start"
                    className="split-scroll-feature-card-text"
                    direction="col"
                    gap={13}
                    mobileGap={24}
                  >
                    <Heading level={3} size={2}>
                      {item.title}
                    </Heading>
                    {item.description && <Prose color="brand">{item.description}</Prose>}
                  </Stack>
                  {href && (
                    <div className="split-scroll-feature-card-action">
                      <Button
                        aria-label={`${item.cta.label} — ${item.title}`}
                        as="a"
                        color="brand"
                        href={href}
                        variant="outlined"
                        {...(item.cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {item.cta.label}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <div className="split-scroll-feature-right-sticky max-992:hidden">
          <div className="split-scroll-feature-full-image-right">
            <Image
              alt={panel.alt}
              className="split-scroll-feature-panel-photo"
              fill
              sizes="57vw"
              src={panel.url ?? ''}
              unoptimized
            />
          </div>
        </div>
        <div className="split-scroll-feature-exit-spacer max-992:hidden" />
      </div>
    </Section>
  )
}
