'use client'

import { useCallback, useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react'
import { useLenis } from 'lenis/react'

import { cn } from '@/lib/utils'

export interface LightboxImage {
  id: string
  src: string
  alt: string
  width: number
  height: number
}

interface LightboxProps {
  images: LightboxImage[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

export function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const lenis = useLenis()
  const isOpen = activeIndex !== null && images.length > 0
  const activeImage = isOpen ? images[activeIndex] : undefined

  const goToPrevious = useCallback(() => {
    if (activeIndex === null) return
    onNavigate((activeIndex - 1 + images.length) % images.length)
  }, [activeIndex, images.length, onNavigate])

  const goToNext = useCallback(() => {
    if (activeIndex === null) return
    onNavigate((activeIndex + 1) % images.length)
  }, [activeIndex, images.length, onNavigate])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') goToPrevious()
      if (event.key === 'ArrowRight') goToNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrevious, isOpen, onClose])

  // Lenis drives the page scroll, so plain `overflow: hidden` on body is not
  // enough to freeze the background while the overlay is open.
  useEffect(() => {
    if (!isOpen) return

    lenis?.stop()
    return () => {
      lenis?.start()
    }
  }, [isOpen, lenis])

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {isOpen && activeImage ? (
          <m.div
            animate={{ opacity: 1 }}
            aria-label="Image gallery viewer"
            aria-modal="true"
            className={cn('fixed inset-0 z-100 flex items-center justify-center bg-overlay/95 p-24 max-992:p-16')}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            role="dialog"
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <button
              aria-label="Close image viewer"
              autoFocus
              className={cn('absolute right-24 top-24 cursor-pointer p-8 text-white opacity-70 transition-opacity duration-300 hover:opacity-100 max-992:right-12 max-992:top-12')}
              onClick={onClose}
              type="button"
            >
              <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
                <path d="M2 2 18 18M18 2 2 18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>

            {images.length > 1 ? (
              <button
                aria-label="View previous image"
                className={cn('absolute left-24 cursor-pointer p-16 text-white opacity-70 transition-opacity duration-300 hover:opacity-100 max-992:left-4 max-992:p-8')}
                onClick={(event) => {
                  event.stopPropagation()
                  goToPrevious()
                }}
                type="button"
              >
                <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 14 24" width="14">
                  <path d="M12 2 2 12l10 10" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            ) : null}

            <m.figure
              animate={{ opacity: 1, scale: 1 }}
              className={cn('relative m-0 flex flex-col items-center gap-16')}
              exit={{ opacity: 0, scale: 0.98 }}
              initial={{ opacity: 0, scale: 0.98 }}
              key={activeImage.id}
              onClick={(event) => event.stopPropagation()}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Image
                alt={activeImage.alt}
                className={cn('max-h-[80svh] w-auto max-w-full object-contain')}
                height={activeImage.height}
                priority
                sizes="90vw"
                src={activeImage.src}
                width={activeImage.width}
              />

              <figcaption className={cn('font-display text-14 leading-19 text-white')}>
                {activeIndex + 1} / {images.length}
              </figcaption>
            </m.figure>

            {images.length > 1 ? (
              <button
                aria-label="View next image"
                className={cn('absolute right-24 cursor-pointer p-16 text-white opacity-70 transition-opacity duration-300 hover:opacity-100 max-992:right-4 max-992:p-8')}
                onClick={(event) => {
                  event.stopPropagation()
                  goToNext()
                }}
                type="button"
              >
                <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 14 24" width="14">
                  <path d="m2 2 10 10L2 22" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            ) : null}
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  )
}
