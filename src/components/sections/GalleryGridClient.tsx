'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'

import { Button, Container, Lightbox } from '@/components/ui'
import { cn } from '@/lib/utils'

export interface GalleryImage {
  id: string
  categoryId: string | null
  src: string
  alt: string
  width: number
  height: number
}

interface GalleryFilter {
  id: string
  label: string
}

const ALL_FILTER: GalleryFilter = { id: 'all', label: 'All' }
const IMAGES_PER_PAGE = 12

interface GalleryFilterDropdownProps {
  filters: GalleryFilter[]
  activeFilterId: string
  onSelect: (filterId: string) => void
}

/* Mobile control — the desktop tab row collapses into this single dropdown below 992. */
function GalleryFilterDropdown({ filters, activeFilterId, onSelect }: GalleryFilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const activeFilter = filters.find((filter) => filter.id === activeFilterId) ?? filters[0]

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  if (!activeFilter) return null

  return (
    <div className={cn('relative mx-auto flex w-fit justify-center 992:hidden')} ref={dropdownRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Filter gallery — currently showing ${activeFilter.label.toLowerCase()}`}
        className={cn('flex cursor-pointer items-center gap-10 font-display text-20 leading-28 capitalize text-brand')}
        onClick={() => setIsOpen((currentlyOpen) => !currentlyOpen)}
        type="button"
      >
        {activeFilter.label}
        <svg
          aria-hidden="true"
          className={cn('transition-transform duration-300 ease-out', isOpen && 'rotate-180')}
          fill="none"
          height="8"
          viewBox="0 0 14 8"
          width="14"
        >
          <path d="m1 1 6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {isOpen ? (
        <div className={cn('absolute left-1/2 top-full z-20 mt-14 flex -translate-x-1/2 flex-col border-1 border-solid border-brand bg-white py-8')} role="listbox">
          {filters.map((filter) => (
            <button
              aria-selected={filter.id === activeFilterId}
              className={cn(
                'cursor-pointer whitespace-nowrap px-32 py-8 font-display text-16 leading-24 capitalize text-brand opacity-50 transition-opacity duration-300 hover:opacity-100',
                filter.id === activeFilterId && 'underline underline-offset-4 opacity-100',
              )}
              key={filter.id}
              onClick={() => {
                onSelect(filter.id)
                setIsOpen(false)
              }}
              role="option"
              type="button"
            >
              {filter.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

interface GalleryGridClientProps {
  images: GalleryImage[]
  filters: GalleryFilter[]
  className: string
  id: string
  css: string
}

export function GalleryGridClient({ images, filters: categoryFilters, className, id, css }: GalleryGridClientProps) {
  const filters: GalleryFilter[] = [ALL_FILTER, ...categoryFilters]

  const [activeFilterId, setActiveFilterId] = useState<string>('all')
  const [visibleCount, setVisibleCount] = useState(IMAGES_PER_PAGE)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredImages = useMemo(
    () => (activeFilterId === 'all' ? images : images.filter((image) => image.categoryId === activeFilterId)),
    [activeFilterId, images],
  )

  const visibleImages = filteredImages.slice(0, visibleCount)
  const hasMoreImages = visibleCount < filteredImages.length

  const selectFilter = (filterId: string) => {
    setActiveFilterId(filterId)
    setVisibleCount(IMAGES_PER_PAGE)
    setLightboxIndex(null)
  }

  return (
    <section className={className} id={id}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <Container>
        {filters.length > 1 ? (
          <>
            <div className={cn('flex flex-wrap items-center justify-center gap-32 max-992:hidden')} role="tablist">
              {filters.map((filter) => (
                <button
                  aria-label={`Show ${filter.label.toLowerCase()} photographs`}
                  aria-selected={filter.id === activeFilterId}
                  className={cn(
                    'cursor-pointer font-display text-20 leading-25 capitalize border-b-1 border-transparent  text-brand opacity-50 transition-opacity duration-300 hover:opacity-100',
                    filter.id === activeFilterId && 'border-b-1 border-solid border-brand opacity-100',
                  )}
                  key={filter.id}
                  onClick={() => selectFilter(filter.id)}
                  role="tab"
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <GalleryFilterDropdown activeFilterId={activeFilterId} filters={filters} onSelect={selectFilter} />
          </>
        ) : null}

        <ul className={cn('mt-81 grid grid-cols-3 gap-12 max-992:mt-50 max-992:grid-cols-2 max-992:gap-14')}>
          {visibleImages.map((image, index) => (
            <li className={cn('list-none')} key={image.id}>
              <button
                aria-label={`Open larger view — ${image.alt}`}
                className={cn('group relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-cream')}
                onClick={() => setLightboxIndex(index)}
                type="button"
              >
                <Image
                  alt={image.alt}
                  className={cn('h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105')}
                  fill
                  loading={index < 6 ? 'eager' : 'lazy'}
                  sizes="(max-width: 992px) 50vw, 33vw"
                  src={image.src}
                  unoptimized
                />
              </button>
            </li>
          ))}
        </ul>

        {hasMoreImages ? (
          <div className={cn('mt-124 flex justify-center max-992:mt-64')}>
            <Button
              aria-label="Load more gallery images"
              color="brand"
              onClick={() => setVisibleCount((currentCount) => currentCount + IMAGES_PER_PAGE)}
              type="button"
              variant="outlined"
            >
              Load more images
            </Button>
          </div>
        ) : null}

        <Lightbox
          activeIndex={lightboxIndex}
          images={visibleImages}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      </Container>
    </section>
  )
}
