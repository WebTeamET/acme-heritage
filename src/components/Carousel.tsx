'use client'

import { type ReactNode, useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

import { cn } from '@/lib/utils'

interface CarouselProps {
  children: ReactNode[]
  options?: Parameters<typeof useEmblaCarousel>[0]
  autoplay?: boolean
  autoplayDelay?: number
  trackClassName?: string
  slideClassName?: string
  className?: string
  onSelectIndex?: (index: number) => void
  /** Tapping a non-active slide scrolls it to center instead of following its click/link. */
  clickToCenter?: boolean
}

/**
 * Headless Embla carousel. Each child becomes one slide.
 * Pass `options` for full Embla config (align, loop, breakpoints, etc.).
 * Pass `slideClassName` to style the slide wrapper — active/prev/next modifier
 * classes (`${slideClassName}--active` etc.) are applied automatically.
 * Pass `onSelectIndex` to track the active slide index in the caller.
 */
export function Carousel({
  children,
  options,
  autoplay = false,
  autoplayDelay = 5000,
  trackClassName,
  slideClassName,
  className,
  onSelectIndex,
  clickToCenter = false,
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    options ?? { loop: true, align: 'start' },
    autoplay ? [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })] : [],
  )

  const [activeIndex, setActiveIndex] = useState(0)

  const handleSelect = useCallback(() => {
    if (!emblaApi) return
    const index = emblaApi.selectedScrollSnap()
    setActiveIndex(index)
    onSelectIndex?.(index)

    // In loop mode Embla inserts DOM clone slides that React never touches.
    // Directly patch directional classes on every node in the container
    // (real slides + clones) so scale + transform-origin work on wrap-around.
    if (slideClassName) {
      // Suffix only attaches to the last space-separated token (matches the
      // `${slideClassName}--active` string built for the initial render below).
      const classNames = slideClassName.trim().split(/\s+/)
      const baseClass = classNames[classNames.length - 1]
      const activeClass = `${baseClass}--active`
      const prevClass = `${baseClass}--prev`
      const nextClass = `${baseClass}--next`
      const realSlideNodes = emblaApi.slideNodes()
      const containerNode = emblaApi.containerNode()
      const totalSlides = realSlideNodes.length

      // Clear all directional classes from every node (real + clones)
      Array.from(containerNode.children).forEach((child) => {
        child.classList.remove(activeClass, prevClass, nextClass)
      })

      // Assign active / prev / next to real slides using circular distance
      realSlideNodes.forEach((node, slideIndex) => {
        if (slideIndex === index) {
          node.classList.add(activeClass)
          return
        }
        const distForward = (slideIndex - index + totalSlides) % totalSlides
        const distBackward = (index - slideIndex + totalSlides) % totalSlides
        node.classList.add(distBackward <= distForward ? prevClass : nextClass)
      })
    }
  }, [emblaApi, onSelectIndex, slideClassName])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', handleSelect)
    handleSelect()
    return () => {
      emblaApi.off('select', handleSelect)
    }
  }, [emblaApi, handleSelect])

  return (
    <div className={cn('overflow-hidden', className)} ref={emblaRef}>
      <div className={cn('flex touch-pan-y select-none', trackClassName)}>
        {children.map((child, index) => {
          const totalSlides = children.length
          let directionalClass = ''
          if (slideClassName && index !== activeIndex) {
            const distForward = (index - activeIndex + totalSlides) % totalSlides
            const distBackward = (activeIndex - index + totalSlides) % totalSlides
            directionalClass =
              distBackward <= distForward ? `${slideClassName}--prev` : `${slideClassName}--next`
          }
          return (
            <div
              className={cn(
                'min-w-0',
                slideClassName,
                index === activeIndex && slideClassName && `${slideClassName}--active`,
                directionalClass,
              )}
              key={index}
              onClickCapture={
                clickToCenter && index !== activeIndex
                  ? (event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      emblaApi?.scrollTo(index)
                    }
                  : undefined
              }
            >
              {child}
            </div>
          )
        })}
      </div>
    </div>
  )
}
