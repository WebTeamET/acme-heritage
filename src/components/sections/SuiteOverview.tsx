'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { CMSButton } from '@/components/CMSLink'
import { Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'

import type { BlockProps } from './BlockProps'

export function SuiteOverview({ sectionId, ...block }: BlockProps<'suiteOverview'>) {
  const {
    heading,
    subtitle,
    borderImage,
    borderImageMobile,
    mainImage,
    mainImageMobile,
    rows,
    bookCta,
    enquireCta,
  } = block
  const border = resolveMedia(borderImage)
  const borderMobile = resolveMedia(borderImageMobile) ?? border
  const main = resolveMedia(mainImage)
  const mainMobile = resolveMedia(mainImageMobile) ?? main
  const rightRef = useRef<HTMLDivElement>(null)
  const [rightTop, setRightTop] = useState<number | null>(null)

  useEffect(() => {
    const right = rightRef.current
    if (!right) return

    const updateRightTop = () => {
      const halfRightHeight = right.getBoundingClientRect().height / 2
      const halfVh = window.innerHeight / 2
      const diff = halfVh - halfRightHeight
      console.log('suite-overview-right 50% height (px):', halfRightHeight)
      console.log('50vh (px):', halfVh)
      console.log('50vh - suite-overview-right 50% height (px):', diff)
      setRightTop(diff)
    }

    updateRightTop()
    window.addEventListener('resize', updateRightTop)
    return () => window.removeEventListener('resize', updateRightTop)
  }, [])

  if (!border || !main) return null

  const { id, className, css } = buildSectionStyling(
    'suite-overview-section 1199:py-100 pb-100 1199:bg-ink-dark px-0! relative z-1',
    block,
    sectionId,
  )

  return (
    <section id={id} className={className}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div className="1199:pl-132 1199:pr-121">
        <div className="suite-overview-inner">
          <div className="suite-overview-left max-1199:bg-ink-dark max-1199:px-76 max-992:px-32 max-1199:py-100">
            <Stack
              gap={12}
              mobileGap={8}
              direction="col"
              className="suite-overview-header 1199:max-w-300 992:pb-41 w-full pb-12"
            >
              <Heading level={2} color="white" uppercase>
                {heading}
              </Heading>
              {subtitle && (
                <Heading
                  level={3}
                  size={5}
                  color="white"
                  uppercase={false}
                  className="suite-overview-subtitle"
                >
                  {subtitle}
                </Heading>
              )}
            </Stack>
            <div className="1366:max-w-467 1199:max-w-400 suite-overview-row-wrapper w-full">
              {(rows ?? []).map((row, index) => (
                <div key={row.id ?? index} className="suite-overview-row">
                  <Image
                    src="/assets/icons/suite-overview-line.svg"
                    width={467}
                    height={1}
                    alt=""
                    aria-hidden="true"
                    className="suite-overview-line block w-full"
                  />
                  <div className="suite-overview-row-inner">
                    <Heading
                      level={3}
                      size={4}
                      color="white"
                      uppercase={false}
                      className="suite-overview-row-label"
                    >
                      {row.label}
                    </Heading>

                    {row.type === 'details' ? (
                      <Stack
                        gap={22}
                        mobileGap={22}
                        direction="col"
                        className="suite-overview-details-body"
                      >
                        <Stack gap={7} mobileGap={7}>
                          {(row.lines ?? []).map((entry, lineIndex) => (
                            <Prose
                              key={entry.id ?? lineIndex}
                              color="white"
                              className="whitespace-pre-wrap"
                            >
                              {entry.line}
                            </Prose>
                          ))}
                        </Stack>
                        {(row.priceFrom || row.priceLabel) && (
                          <div className="suite-overview-price">
                            {row.priceFrom && (
                              <Prose color="white" className="suite-overview-price-amount">
                                {row.priceFrom}
                              </Prose>
                            )}
                            {row.priceLabel && (
                              <Prose color="white" className="font-display">
                                {row.priceLabel}
                              </Prose>
                            )}
                          </div>
                        )}
                      </Stack>
                    ) : (
                      <Stack as="ul" gap={7} mobileGap={7} className="suite-overview-list">
                        {(row.items ?? []).map((entry, itemIndex) => (
                          <li key={entry.id ?? itemIndex} className="suite-overview-list-item">
                            {entry.item}
                          </li>
                        ))}
                      </Stack>
                    )}
                  </div>
                </div>
              ))}
              <Image
                src="/assets/icons/suite-overview-line.svg"
                width={467}
                height={1}
                alt=""
                aria-hidden="true"
                className="suite-overview-line block w-full"
              />
            </div>
          </div>

          <div
            ref={rightRef}
            className="suite-overview-right max-1920:1199:max-w-507 max-1199:pt-64 w-full"
            style={rightTop !== null ? { top: `${rightTop - 25}px` } : undefined}
          >
            <div className="suite-detail-right-wrapper">
              <div className="suite-detail-image-wrapper">
                <div className="suite-detail-note-wrap">
                  <Image
                    src="/assets/decorative/suite_detail_last_layer.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="suite-detail-note-image max-767:hidden"
                    unoptimized
                  />
                  <Image
                    src="/assets/decorative/suite-detail-last-layer-mobile.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="suite-detail-note-image 767:hidden"
                    unoptimized
                  />
                </div>

                <div className="suite-detail-border-container">
                  <div className="suite-detail-border-frame">
                    <Image
                      src={border.url ?? ''}
                      alt={border.alt}
                      fill
                      className="suite-detail-border-image max-767:hidden"
                      unoptimized
                    />
                    {borderMobile && (
                      <Image
                        src={borderMobile.url ?? ''}
                        alt={borderMobile.alt}
                        fill
                        className="suite-detail-border-image 767:hidden"
                        unoptimized
                      />
                    )}
                  </div>
                </div>

                <div className="suite-detail-polaroid-container">
                  <div className="suite-detail-polaroid-frame-wrap">
                    <Image
                      src="/assets/decorative/suite-detail-polaroid.webp"
                      alt=""
                      aria-hidden="true"
                      fill
                      className="suite-detail-polaroid-frame-image"
                      unoptimized
                    />
                    <div className="suite-detail-photo-wrap">
                      <Image
                        src={main.url ?? ''}
                        alt={main.alt}
                        fill
                        className="suite-detail-photo-image max-767:hidden"
                        unoptimized
                      />
                      {mainMobile && (
                        <Image
                          src={mainMobile.url ?? ''}
                          alt={mainMobile.alt}
                          fill
                          className="suite-detail-photo-image 767:hidden"
                          unoptimized
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="suite-detail-pin-wrap">
                  <Image
                    src="/assets/decorative/suite-detail-pin.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="suite-detail-pin-image"
                    unoptimized
                  />
                </div>
              </div>
            </div>

            {(bookCta?.label || enquireCta?.label) && (
              <>
                <Stack
                  direction="row"
                  gap={16}
                  mobileGap={16}
                  align="center"
                  justify="center"
                  className="suite-overview-actions 767:pt-32 1199:hidden pt-40"
                >
                  {bookCta?.label && (
                    <CMSButton
                      color="ink"
                      data={bookCta}
                      hideBreakpointStyle
                      className="suite-overview-cta-1"
                    />
                  )}
                  {enquireCta?.label && <CMSButton color="ink" data={enquireCta} />}
                </Stack>
                <Stack
                  direction="row"
                  gap={16}
                  mobileGap={16}
                  align="center"
                  justify="center"
                  className="suite-overview-actions 767:pt-32 max-1199:hidden pt-40"
                >
                  {bookCta?.label && <CMSButton color="white" data={bookCta} />}
                  {enquireCta?.label && <CMSButton color="white" data={enquireCta} />}
                </Stack>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
