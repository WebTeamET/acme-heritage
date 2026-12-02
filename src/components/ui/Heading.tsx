import React from 'react'

import { cn } from '@/lib/utils'

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
type HeadingColor = 'brand' | 'white' | 'ink'

interface HeadingProps {
  /** Semantic heading level (h1–h6). */
  level?: HeadingLevel
  /** Visual size, decoupled from semantics. Defaults to match `level`. */
  size?: HeadingLevel
  color?: HeadingColor
  uppercase?: boolean
  className?: string
  children: React.ReactNode
}

const colorMap: Record<HeadingColor, string> = {
  brand: 'text-brand',
  white: 'text-white',
  ink: 'text-ink',
}

const sizeMap: Record<HeadingLevel, string> = {
  1: 'text-20 leading-28 992:text-24 992:leading-33 1199:text-30 1199:leading-41',
  2: 'text-20 leading-28 992:text-24 992:leading-33 1199:text-30 1199:leading-41',
  3: 'text-16 leading-22 992:text-24 992:leading-33',
  4: 'text-16 leading-22 992:text-20 992:leading-28',
  5: 'text-14 leading-19 992:text-20 992:leading-28',
  6: 'text-18 leading-28',
}

/**
 * Display heading using the brand display font. `level` controls the semantic
 * tag (for accessibility/SEO); `size` controls the visual scale independently.
 */
export function Heading({
  level = 2,
  size,
  color = 'brand',
  uppercase = true,
  className,
  children,
}: HeadingProps) {
  const Tag = `h${level}` as React.ElementType
  return (
    <Tag
      className={cn(
        'font-display font-normal tracking-normal text-balance',
        sizeMap[size ?? level],
        colorMap[color],
        uppercase && 'uppercase',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
