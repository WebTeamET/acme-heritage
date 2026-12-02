'use client'

import { type ReactNode, useRef } from 'react'
import { LazyMotion, domAnimation, m, useScroll, useTransform } from 'motion/react'

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** Y-axis travel in px — positive moves up on scroll. Default: 80 */
  speed?: number
}

/**
 * Scroll-driven parallax wrapper. Translates children along the Y axis as
 * the element passes through the viewport — creates depth on image layers.
 *
 * Uses LazyMotion + domAnimation to keep the bundle small. Client component.
 */
export function Parallax({ children, className, speed = 80 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div ref={ref} className={className} style={{ y }}>
        {children}
      </m.div>
    </LazyMotion>
  )
}
