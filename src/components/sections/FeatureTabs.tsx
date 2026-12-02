'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  LazyMotion,
  domAnimation,
  m,
  type MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react'

import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'
import type { Stay } from '@/payload-types'

import type { BlockProps } from './BlockProps'

type StayType = Stay

interface LayerProps {
  entry: StayType
  index: number
  total: number
  isMobile: boolean
  scrollYProgress: MotionValue<number>
}

/** Own `useTransform`/`useMotionTemplate` calls per layer — keeps hook count fixed regardless of how many stay types are configured. */
function BgLayer({ entry, index, total, isMobile, scrollYProgress }: LayerProps) {
  const step = 1 / total
  const wipeDuration = step * 0.8
  const range: [number, number] = [index * step, index * step + wipeDuration]

  const reveal = useTransform(scrollYProgress, range, [100, 0])
  const desktopClip = useMotionTemplate`inset(0 0 0 ${reveal}%)`
  const mobileClip = useMotionTemplate`inset(${reveal}% 0 0 0)`

  const desktop = resolveMedia(entry.featureCard?.heroImage)
  const mobile = resolveMedia(entry.featureCard?.heroImageMobile) ?? desktop
  if (!desktop) return null

  const clipPath = index === 0 ? 'inset(0 0 0 0%)' : isMobile ? mobileClip : desktopClip

  return (
    <m.div className={cn('feature-tabs-bg')} style={{ clipPath }}>
      <m.div className={cn('feature-tabs-bg-zoom')}>
        <Image
          alt={desktop.alt}
          className={cn('feature-tabs-bg-image', 'max-1023:hidden')}
          fill
          priority={index === 0}
          sizes="100vw"
          src={desktop.url ?? ''}
          unoptimized
        />
        {mobile && (
          <Image
            alt={mobile.alt}
            className={cn('feature-tabs-bg-image', '1023:hidden')}
            fill
            priority={index === 0}
            sizes="100vw"
            src={mobile.url ?? ''}
            unoptimized
          />
        )}
      </m.div>
    </m.div>
  )
}

interface ProgressItemProps {
  entry: StayType
  index: number
  total: number
  isActive: boolean
  scrollYProgress: MotionValue<number>
}

function ProgressItem({ entry, index, total, isActive, scrollYProgress }: ProgressItemProps) {
  const step = 1 / total
  const range: [number, number] = [index * step, index + 1 === total ? 1 : (index + 1) * step]
  const fillPercent = useTransform(scrollYProgress, range, [0, 100])
  const fillWidth = useMotionTemplate`${fillPercent}%`

  return (
    <div className={cn('feature-tabs-item', !isActive && 'feature-tabs-item--inactive')}>
      <Heading size={4} color='white' className={cn('feature-tabs-number')}>{String(index + 1).padStart(2, '0')}</Heading>
      <span className={cn('feature-tabs-divider')}>
        <m.span className={cn('feature-tabs-divider-fill')} style={{ width: fillWidth }} />
      </span>
      <span className={cn('feature-tabs-name')}>{entry.name}</span>
    </div>
  )
}

export function FeatureTabs({ sectionId, ...block }: BlockProps<'featureTabs'>) {
  const { stays } = block
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const items = (stays ?? []).filter((stay): stay is Stay => typeof stay === 'object')
  const total = items.length

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 993)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const nextIndex = Math.min(total - 1, Math.floor(value * total))
    setActiveIndex((currentIndex) => (currentIndex === nextIndex ? currentIndex : nextIndex))
  })

  if (!total) return null

  const activeStayType = items[activeIndex]
  const { id, className, css } = buildSectionStyling('feature-tabs-section', block, sectionId)

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={containerRef}
        id={id}
        className={className}
        style={{ height: `${total * 100}vh` }}
      >
        {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
        <div className={cn('feature-tabs-frame')}>
          {items.map((stayType, index) => (
            <BgLayer
              key={stayType.id ?? index}
              entry={stayType}
              index={index}
              isMobile={isMobile}
              scrollYProgress={scrollYProgress}
              total={total}
            />
          ))}

          <div className={cn('feature-tabs-gradient')} />
          <div className={cn('feature-tabs-gradient-2')} />

          <Container className={cn('feature-tabs-content')}>
            <Stack className={cn('feature-tabs-text')} gap={31} mobileGap={20}>
              <Heading color="white" level={2}>
                {activeStayType.name}
              </Heading>

              {activeStayType.featureCard?.description && (
                <Prose color="white">{activeStayType.featureCard.description}</Prose>
              )}

              {activeStayType.featureCard?.ctaLabel && activeStayType.slug && (
                <Button
                  aria-label={`Discover the ${activeStayType.name}`}
                  as="a"
                  className="w-fit"
                  color="white"
                  href={`/stay/${activeStayType.slug}/`}
                  variant="link"
                >
                  {activeStayType.featureCard.ctaLabel}
                </Button>
              )}
            </Stack>

            <div className={cn('feature-tabs-list')}>
              {items.map((stayType, index) => (
                <ProgressItem
                  entry={stayType}
                  index={index}
                  isActive={index === activeIndex}
                  key={stayType.id ?? index}
                  scrollYProgress={scrollYProgress}
                  total={total}
                />
              ))}
            </div>
          </Container>
        </div>
      </section>
    </LazyMotion>
  )
}
