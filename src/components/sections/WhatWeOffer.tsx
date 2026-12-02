import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function WhatWeOffer({ sectionId, ...block }: BlockProps<'whatWeOffer'>) {
  const {
    variant,
    heading,
    image,
    imageMobile,
    flagImage,
    flagImageMobile,
    listItems,
    overlayImage,
    overlayImageMobile,
    secondImage,
    secondImageMobile,
    accentImage,
    accentImageMobile,
    description,
    cta,
    position,
  } = block
  const photo = resolveMedia(image)
  const photoMobile = resolveMedia(imageMobile) ?? photo
  const flag = resolveMedia(flagImage)
  const flagMobile = resolveMedia(flagImageMobile) ?? flag
  const overlay = resolveMedia(overlayImage)
  const overlayMobile = resolveMedia(overlayImageMobile) ?? overlay
  const second = resolveMedia(secondImage)
  const secondMobile = resolveMedia(secondImageMobile) ?? second
  const accent = resolveMedia(accentImage)
  const accentMobile = resolveMedia(accentImageMobile) ?? accent
  const href = cta?.label ? resolveHref(cta) : null

  if (!photo) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('whatweoffer-section general-padding')}
      styling={block}
    >
      <Container variant="lg">
        <div
          className={cn(
            'whatweoffer-list',
            variant === 'list' && 'whatweoffer-list-block',
            flag ? 'max-w-none!' : '',
          )}
        >
          <div
            className={cn(
              'whatweoffer-row',
              position === 'center' && 'whatweoffer-row-centered',
              position === 'bottom' && 'whatweoffer-row-bottom',
            )}
          >
            <div className={cn('whatweoffer-media')}>
              {variant === 'collage' && second ? (
                <div className={cn('whatweoffer-collage')}>
                  <div className={cn('whatweoffer-collage-item')}>
                    <Image
                      alt={photo.alt}
                      className={cn(
                        'whatweoffer-media-image border border-solid border-black',
                        'max-1023:hidden',
                      )}
                      fill
                      sizes="(max-width: 992px) 50vw, 276px"
                      src={photo.url ?? ''}
                      unoptimized
                    />
                    {photoMobile && (
                      <Image
                        alt={photoMobile.alt}
                        className={cn(
                          'whatweoffer-media-image border border-solid border-black',
                          '1023:hidden',
                        )}
                        fill
                        sizes="(max-width: 992px) 50vw, 276px"
                        src={photoMobile.url ?? ''}
                        unoptimized
                      />
                    )}
                  </div>
                  <div className={cn('whatweoffer-collage-item')}>
                    <Image
                      alt={second.alt}
                      className={cn(
                        'whatweoffer-media-image border border-solid border-black',
                        'max-1023:hidden',
                      )}
                      fill
                      sizes="(max-width: 992px) 50vw, 271px"
                      src={second.url ?? ''}
                      unoptimized
                    />
                    {secondMobile && (
                      <Image
                        alt={secondMobile.alt}
                        className={cn(
                          'whatweoffer-media-image border border-solid border-black',
                          '1023:hidden',
                        )}
                        fill
                        sizes="(max-width: 992px) 50vw, 271px"
                        src={secondMobile.url ?? ''}
                        unoptimized
                      />
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    alt={photo.alt}
                    className={cn(
                      'whatweoffer-media-image max-1023:hidden border border-solid border-black',
                    )}
                    fill
                    sizes="(max-width: 992px) 100vw, 557px"
                    src={photo.url ?? ''}
                    unoptimized
                  />
                  {photoMobile && (
                    <Image
                      alt={photoMobile.alt}
                      className={cn(
                        'whatweoffer-media-image 1023:hidden border border-solid border-black',
                      )}
                      fill
                      sizes="(max-width: 992px) 100vw, 557px"
                      src={photoMobile.url ?? ''}
                      unoptimized
                    />
                  )}
                </>
              )}

              {variant === 'overlay' && overlay && (
                <div className={cn('whatweoffer-overlay')}>
                  <Image
                    alt=""
                    aria-hidden="true"
                    className={cn('whatweoffer-overlay-image', 'max-1023:hidden')}
                    fill
                    sizes="254px"
                    src={overlay.url ?? ''}
                    unoptimized
                  />
                  {overlayMobile && (
                    <Image
                      alt=""
                      aria-hidden="true"
                      className={cn('whatweoffer-overlay-image', '1023:hidden')}
                      fill
                      sizes="254px"
                      src={overlayMobile.url ?? ''}
                      unoptimized
                    />
                  )}
                </div>
              )}

              {variant === 'collage' && accent && (
                <div className={cn('whatweoffer-accent')}>
                  <Image
                    alt=""
                    aria-hidden="true"
                    className={cn('whatweoffer-accent-image', 'max-1023:hidden')}
                    fill
                    sizes="189px"
                    src={accent.url ?? ''}
                    unoptimized
                  />
                  {accentMobile && (
                    <Image
                      alt=""
                      aria-hidden="true"
                      className={cn('whatweoffer-accent-image', '1023:hidden')}
                      fill
                      sizes="189px"
                      src={accentMobile.url ?? ''}
                      unoptimized
                    />
                  )}
                </div>
              )}
            </div>

            {flag && (
              <div className={cn('whatweoffer-flag')}>
                <Image
                  alt=""
                  aria-hidden="true"
                  className={cn('whatweoffer-flag-image', 'max-1023:hidden')}
                  fill
                  sizes="(max-width: 992px) 90vw, 500px"
                  src={flag.url ?? ''}
                  unoptimized
                />
                {flagMobile && (
                  <Image
                    alt=""
                    aria-hidden="true"
                    className={cn('whatweoffer-flag-image', '1023:hidden')}
                    fill
                    sizes="(max-width: 992px) 90vw, 500px"
                    src={flagMobile.url ?? ''}
                    unoptimized
                  />
                )}
              </div>
            )}

            <Stack className={cn('whatweoffer-content ml-auto')} gap={19} mobileGap={16}>
              <Heading level={2}>{heading}</Heading>

              {variant === 'list' && listItems && listItems.length > 0 && (
                <Prose color="brand">
                  <ul className={cn('whatweoffer-list-items')}>
                    {listItems.map((entry, index) => (
                      <li key={entry.id ?? index}>{entry.item}</li>
                    ))}
                  </ul>
                </Prose>
              )}

              {description && <Prose color="brand">{description}</Prose>}

              {href && (
                <Button
                  aria-label={`${cta.label} — ${heading}`}
                  as="a"
                  className={cn('whatweoffer-cta 992:mt-5')}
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
        </div>
      </Container>
    </Section>
  )
}
