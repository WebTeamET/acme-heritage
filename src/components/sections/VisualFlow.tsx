'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useTransform,
  type MotionValue,
} from 'motion/react'

import { CMSButton } from '@/components/CMSLink'
import { Heading, Prose, Stack } from '@/components/ui'
import { focalObjectPosition } from '@/lib/image'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import type { BlockProps } from './BlockProps'

// These fractions only size the opacity input windows below — the cut-through/expand play on a
// timer, not on scroll position, so they're just proportions of the autoplay clock, not real
// scroll distance.
const SCROLL_FLIP_END = 0.4
const MOBILE_FLIP_END = 0.79
const IMAGE_DEFAULT_WIDTH = 237
const IMAGE_DEFAULT_HEIGHT = 226
/** Autoplay cuts through one image every this many seconds once the section comes into view. */
const AUTOPLAY_STEP_SECONDS = 0.3
/** Width (in flipProgress units) of the opacity swap at each cut — small enough to read as an
 *  instant hard cut, but non-zero so useTransform doesn't divide by a zero-length segment. */
const HARD_CUT_EPS = 0.001
/** How long the last image takes to zoom to full screen once the cut-through finishes. */
const EXPAND_DURATION_SECONDS = 0.9
/** Keys that would otherwise scroll the page while the sequence is locked. */
const SCROLL_LOCK_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
])

interface SlotImageEntry {
  image: number | Media
  imageMobile?: (number | null) | Media
}

interface ExperienceCardProps {
  flipProgress: MotionValue<number>
  opacityInput: number[]
  opacityOutput: number[]
  zIndex: number
  entry: SlotImageEntry
  isLastImage: boolean
  priority: boolean
}

/** Own component (not inlined in the parent's .map()) so `useTransform` is called once per card
 *  instance, not inside a loop — `images` is a CMS array whose length can vary. */
function ExperienceCard({
  flipProgress,
  opacityInput,
  opacityOutput,
  zIndex,
  entry,
  isLastImage,
  priority,
}: ExperienceCardProps) {
  const opacity = useTransform(flipProgress, opacityInput, opacityOutput)
  const desktop = resolveMedia(entry.image)
  const mobile = resolveMedia(entry.imageMobile) ?? desktop
  if (!desktop) return null

  return (
    <m.div className="experience-showcase-card-face" style={{ opacity, zIndex }}>
      <Image
        alt={desktop.alt}
        className={cn('experience-showcase-image', 'max-1023:hidden')}
        fill
        priority={priority}
        sizes={isLastImage ? '100vw' : undefined}
        src={desktop.url ?? ''}
        style={{ objectPosition: focalObjectPosition(desktop) }}
        unoptimized
      />
      {mobile && (
        <Image
          alt={mobile.alt}
          className={cn('experience-showcase-image', '1023:hidden')}
          fill
          priority={priority}
          sizes={isLastImage ? '100vw' : undefined}
          src={mobile.url ?? ''}
          style={{ objectPosition: focalObjectPosition(mobile) }}
          unoptimized
        />
      )}
    </m.div>
  )
}

export function VisualFlow({ sectionId, ...block }: BlockProps<'visualFlow'>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [win, setWin] = useState({ w: 1440, h: 900 })
  const [isMobile, setIsMobile] = useState(false)
  const [isExpanding, setIsExpanding] = useState(false)

  useEffect(() => {
    function handleResize() {
      setWin({ w: window.innerWidth, h: window.innerHeight })
      setIsMobile(window.innerWidth < 992)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const totalImages = block.images.length
  const expandLastImage = block.expandLastImage ?? true

  const flipEnd = !expandLastImage
    ? 1
    : isMobile
      ? MOBILE_FLIP_END
      : SCROLL_FLIP_END
  const slotWidth = flipEnd / totalImages

  // Images cut through automatically (like a loader) once the section is in view — not scroll-driven.
  // The section is a single viewport tall; real page scroll is locked for the duration so the user
  // can't scroll past mid-sequence and land somewhere unrelated once it's done.
  const isInView = useInView(frameRef, { amount: 0.5, once: true })
  const flipProgress = useMotionValue(0)
  const imgW = useMotionValue<number>(IMAGE_DEFAULT_WIDTH)
  const imgH = useMotionValue<number>(IMAGE_DEFAULT_HEIGHT)

  useEffect(() => {
    if (!isInView) return

    const preventScroll = (e: Event) => e.preventDefault()
    const preventScrollKeys = (e: KeyboardEvent) => {
      if (SCROLL_LOCK_KEYS.has(e.key)) e.preventDefault()
    }
    window.addEventListener('wheel', preventScroll, { passive: false })
    window.addEventListener('touchmove', preventScroll, { passive: false })
    window.addEventListener('keydown', preventScrollKeys)
    const unlock = () => {
      window.removeEventListener('wheel', preventScroll)
      window.removeEventListener('touchmove', preventScroll)
      window.removeEventListener('keydown', preventScrollKeys)
    }

    let releaseTimeout: ReturnType<typeof setTimeout>
    const controls = animate(flipProgress, flipEnd, {
      duration: (totalImages - 1) * AUTOPLAY_STEP_SECONDS,
      ease: 'linear',
      onComplete: () => {
        // Cut-through is done — the last image zooms to full screen on its own, no scroll needed.
        if (expandLastImage && !isMobile) {
          setIsExpanding(true)
          animate(imgW, win.w, { duration: EXPAND_DURATION_SECONDS, ease: 'easeInOut' })
          animate(imgH, win.h, {
            duration: EXPAND_DURATION_SECONDS,
            ease: 'easeInOut',
            onComplete: unlock,
          })
        } else {
          releaseTimeout = setTimeout(unlock, 400)
        }
      },
    })
    return () => {
      controls.stop()
      clearTimeout(releaseTimeout)
      unlock()
    }
  }, [isInView, flipProgress, flipEnd, totalImages, expandLastImage, isMobile, win, imgW, imgH])

  // Deliberately not wrapped in the shared <Section> primitive because its markup/prop shape
  // doesn't fit the extra pin-spacer div this component needs. Styling-tab id/class/spacing is
  // still applied by hand below, on the outer wrapper — containerRef stays on the inner element
  // so its own scroll-progress measurement is unaffected.
  const { id, className, css } = buildSectionStyling(
    'experience-showcase-section',
    block,
    sectionId,
  )

  return (
    <LazyMotion features={domAnimation}>
      <div className={className} id={id}>
        {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
        <div className="experience-showcase-container" ref={containerRef}>
          <div
            className={cn('experience-showcase-frame', expandLastImage && '992:h-screen')}
            ref={frameRef}
            style={!expandLastImage ? { height: 'auto' } : undefined}
          >
            {!isExpanding && (
              <div className="experience-showcase-heading">
                <Heading color="brand" level={2}>
                  {block.heading}
                </Heading>
              </div>
            )}

            <div className="experience-showcase-card-container">
              <m.div
                className="experience-showcase-card-deck"
                style={{
                  width: isMobile || !expandLastImage ? IMAGE_DEFAULT_WIDTH : imgW,
                  height: isMobile || !expandLastImage ? IMAGE_DEFAULT_HEIGHT : imgH,
                }}
              >
                {block.images.map((entry, index) => {
                  const isFirst = index === 0
                  const isLastImage = index === totalImages - 1
                  const slotStart = index * slotWidth
                  const slotEnd = isLastImage ? flipEnd : (index + 1) * slotWidth

                  // Hard cut: each image is fully opaque only within its own slot, instantly
                  // swapping for the next — no cross-fade, no rotation.
                  const opacityInput = isFirst
                    ? [slotStart, slotEnd, slotEnd + HARD_CUT_EPS]
                    : isLastImage
                      ? [slotStart - HARD_CUT_EPS, slotStart, slotEnd]
                      : [slotStart - HARD_CUT_EPS, slotStart, slotEnd, slotEnd + HARD_CUT_EPS]

                  const opacityOutput = isFirst
                    ? [1, 1, 0]
                    : isLastImage
                      ? [0, 1, 1]
                      : [0, 1, 1, 0]

                  return (
                    <ExperienceCard
                      entry={entry}
                      flipProgress={flipProgress}
                      isLastImage={isLastImage}
                      key={entry.id ?? index}
                      opacityInput={opacityInput}
                      opacityOutput={opacityOutput}
                      priority={index === 0}
                      zIndex={totalImages - index}
                    />
                  )
                })}
              </m.div>
            </div>

            {!isExpanding && (
              <div className="experience-showcase-body">
                <Stack align="center" gap={23} mobileGap={15}>
                  {block.description && <Prose color="brand-light">{block.description}</Prose>}
                  <CMSButton color="brand" data={block.cta} />
                </Stack>
              </div>
            )}
          </div>
        </div>
      </div>
    </LazyMotion>
  )
}
