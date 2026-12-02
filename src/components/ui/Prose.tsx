import React from 'react'

import { cn } from '@/lib/utils'

type ProseColor = 'brand' | 'brand-light' | 'ink' | 'ink-light' | 'white'
type ProseFont = 'body' | 'accent' | 'display'

interface ProseProps {
  color?: ProseColor
  font?: ProseFont
  className?: string
  children: React.ReactNode | React.ReactNode[]
}

const colors: Record<ProseColor, string> = {
  brand: 'text-brand prose-headings:text-brand prose-a:text-brand',
  'brand-light': 'text-brand/70 prose-headings:text-brand/70 prose-a:text-brand/70 max-w-full',
  ink: 'text-ink prose-headings:text-ink prose-a:text-ink',
  'ink-light': 'text-ink/70 prose-headings:text-ink/70 prose-a:text-ink/70',
  white: 'text-white prose-headings:text-white prose-a:text-white',
}

const fonts: Record<ProseFont, string> = {
  body: 'font-body',
  accent: 'font-accent',
  display: 'font-display',
}

export function Prose({ color = 'ink', font = 'body', className, children }: ProseProps) {
  return (
    <div
      className={cn(
        'prose text-12 leading-18 font-normal',
        fonts[font],
        colors[color],
        className,
      )}
    >
      {Array.isArray(children) ? (
        children.map((child, i) => <p key={i}>{child}</p>)
      ) : (
          <>
          {children}
          </>
      )}
    </div>
  )
}