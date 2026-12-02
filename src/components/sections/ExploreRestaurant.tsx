import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Container, Heading, Parallax, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ExploreRestaurant({ sectionId, ...block }: BlockProps<'exploreRestaurant'>) {
  const { mainImage, mainImageMobile, polaroidImage, polaroidImageMobile, heading, description, cta } = block
  const main = resolveMedia(mainImage)
  const mainMobile = resolveMedia(mainImageMobile) ?? main
  const polaroid = resolveMedia(polaroidImage)
  const polaroidMobile = resolveMedia(polaroidImageMobile) ?? polaroid
  const href = cta?.label ? resolveHref(cta) : null

  if (!main || !polaroid) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('explore-restaurant-section general-padding')}
      styling={block}
    >
      <Container className={cn('explore-restaurant-inner')} variant="lg">
        <div className="max-992:mt-45 max-992:px-23 992:mr-80 1199:mr-117 max-992:order-last 992:col-span-5 col-span-12">
          <Stack className={cn('explore-restaurant-content')} gap={19} mobileGap={24}>
            <Heading level={2}>{heading}</Heading>
            {description && <Prose color="brand">{description}</Prose>}
            {href && (
              <Button
                aria-label={`${cta.label} — ${heading}`}
                as="a"
                className={cn('explore-restaurant-cta 992:mt-5')}
                color="brand"
                href={href}
                variant="outlined"
                {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {cta.label}
              </Button>
            )}
          </Stack>
        </div>

        <Parallax speed={20} className={cn('explore-restaurant-media')}>
          <Image
            alt={main.alt}
            className={cn('explore-restaurant-media-image', 'max-1023:hidden')}
            fill
            sizes="(max-width: 992px) 100vw, 669px"
            src={main.url ?? ''}
            unoptimized
          />
          {mainMobile && (
            <Image
              alt={mainMobile.alt}
              className={cn('explore-restaurant-media-image', '1023:hidden')}
              fill
              sizes="(max-width: 992px) 100vw, 669px"
              src={mainMobile.url ?? ''}
              unoptimized
            />
          )}

          <div className={cn('explore-restaurant-polaroid')}>
            <Image
              alt=""
              aria-hidden="true"
              className={cn('explore-restaurant-polaroid-frame')}
              fill
              sizes="262px"
              src="/assets/decorative/scrapbook-intro-pattern1.webp"
              unoptimized
            />
            <div className={cn('explore-restaurant-polaroid-photo-wrap')}>
              <Image
                alt={polaroid.alt}
                className={cn('explore-restaurant-polaroid-photo', 'max-1023:hidden')}
                fill
                sizes="220px"
                src={polaroid.url ?? ''}
                unoptimized
              />
              {polaroidMobile && (
                <Image
                  alt={polaroidMobile.alt}
                  className={cn('explore-restaurant-polaroid-photo', '1023:hidden')}
                  fill
                  sizes="220px"
                  src={polaroidMobile.url ?? ''}
                  unoptimized
                />
              )}
            </div>
          </div>
        </Parallax>
      </Container>
    </Section>
  )
}
