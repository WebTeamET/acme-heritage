import { getMediaByCategories, getMediaCategoryOrder } from '@/lib/mediaByCategory'
import { toMediaSrc } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'

import { GalleryGridClient, type GalleryImage } from './GalleryGridClient'
import type { BlockProps } from './BlockProps'

export async function GalleryGrid({ sectionId, ...block }: BlockProps<'galleryGrid'>) {
  const categories = (block.categories ?? []).filter(
    (category): category is Exclude<typeof category, number> => typeof category === 'object' && category !== null,
  )
  const categoryIds = categories.map((category) => category.id)

  const [media, categoryOrder] = await Promise.all([
    getMediaByCategories(categoryIds),
    getMediaCategoryOrder(),
  ])

  const images: GalleryImage[] = media
    .filter((item) => Boolean(item.url))
    .map((item) => {
      const category = item.category && typeof item.category === 'object' ? item.category : null
      return {
        id: String(item.id),
        categoryId: category?.slug ?? null,
        src: toMediaSrc(item.url as string),
        alt: item.alt,
        width: item.width ?? 1600,
        height: item.height ?? 1200,
      }
    })

  if (!images.length) return null

  // Filter tabs reflect the categories actually present in the fetched media, not just the
  // block's selected categories — so "show all media" (no categories selected) still gets tabs.
  // Ordered to match the Media Categories collection's own (drag-to-reorder) order.
  const filterMap = new Map(
    media
      .map((item) => (item.category && typeof item.category === 'object' ? item.category : null))
      .filter((category): category is NonNullable<typeof category> => Boolean(category?.slug))
      .map((category) => [category.slug as string, { id: category.slug as string, label: category.title }]),
  )
  const filters = categoryOrder
    .map((slug) => filterMap.get(slug))
    .filter((filter): filter is NonNullable<typeof filter> => Boolean(filter))

  const { id, className, css } = buildSectionStyling('gallery-grid-section general-padding', block, sectionId)

  return <GalleryGridClient className={className} css={css} filters={filters} id={id} images={images} />
}
