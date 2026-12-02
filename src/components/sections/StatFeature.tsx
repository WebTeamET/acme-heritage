'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

import { Heading, Prose, Stack } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import type { Media } from '@/payload-types'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

const NUMERIC_PREFIX = /^(\d+(?:\.\d+)?)(.*)$/

interface StatCounterProps {
  value: string
  label: string
  isActive: boolean
}

function StatCounter({ value, label, isActive }: StatCounterProps) {
  const match = value.match(NUMERIC_PREFIX)
  const targetValue = match ? Number(match[1]) : null
  const suffix = match ? match[2] : value

  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (targetValue === null || !isActive || hasAnimated.current) return
    hasAnimated.current = true
    const duration = 1500
    const startTime = performance.now()
    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(easedProgress * targetValue))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isActive, targetValue])

  const displayValue = targetValue === null ? value : `${count}${suffix}`

  return (
    <Stack
      className="stats-feature-stat-item flex-wrap items-baseline"
      direction="row"
      gap={0}
      mobileDirection="col"
      mobileGap={5}
    >
      <span className="stats-feature-stat-value relative shrink-0">
        {targetValue !== null && (
          <span aria-hidden className="pointer-events-none opacity-0 select-none">
            {value}&nbsp;
          </span>
        )}
        <span
          className={targetValue !== null ? 'absolute top-0 left-0 whitespace-nowrap' : undefined}
        >
          {displayValue}&nbsp;
        </span>
      </span>
      <Heading
        className="stats-feature-stat-label capitalize"
        color="brand"
        level={5}
        uppercase={false}
      >
        {label}
      </Heading>
    </Stack>
  )
}

interface StatPolaroidProps {
  photo: Media
  variant: 'back' | 'front'
}

function StatPolaroid({ photo, variant }: StatPolaroidProps) {
  return (
    <div className={`stats-feature-polaroid stats-feature-polaroid-${variant}`}>
      <Image
        alt=""
        aria-hidden="true"
        className="stats-feature-frame"
        fill
        src="/assets/backgrounds/feature-story-image-bg.webp"
        unoptimized
      />
      <div className="stats-feature-photo-wrap">
        <Image
          alt={photo.alt}
          className="stats-feature-photo"
          fill
          src={photo.url ?? ''}
          unoptimized
        />
      </div>
    </div>
  )
}

export function StatFeature({ sectionId, ...block }: BlockProps<'statFeature'>) {
  const { heading, description, stats, image } = block
  const photo = resolveMedia(image)

  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const element = statsRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true)
      },
      { threshold: 0.2 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  if (!photo) return null

  return (
    <Section
      autoId={sectionId}
      className="stats-feature-section general-padding overflow-hidden"
      styling={block}
    >
      <div className="stats-feature-inner 1199:pl-124 992:pl-40">
        <div className="stats-feature-layout">
          <div className="stats-feature-media">
            <StatPolaroid photo={photo} variant="back" />
            <StatPolaroid photo={photo} variant="front" />
          </div>

          <Stack className="stats-feature-content" gap={64} mobileGap={32}>
            <Stack direction="col" gap={23} mobileGap={32}>
              <Heading color="brand" level={2} uppercase>
                {heading}
              </Heading>
              {description && <Prose color="brand-light">{description}</Prose>}
            </Stack>
            {stats?.length ? (
              <div className="stats-feature-stats" ref={statsRef}>
                <Stack align="start" gap={22} mobileGap={24}>
                  {stats.map((stat, index) => (
                    <StatCounter
                      key={stat.id ?? index}
                      isActive={statsVisible}
                      label={stat.label}
                      value={stat.value}
                    />
                  ))}
                </Stack>
              </div>
            ) : null}
          </Stack>
        </div>
      </div>
    </Section>
  )
}
