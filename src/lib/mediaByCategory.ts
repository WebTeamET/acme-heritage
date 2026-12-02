import { getPayload } from 'payload'

import type { Media } from '@/payload-types'
import config from '@/payload.config'

/** Populates each Media doc's `category` relationship one level deep. */
const QUERY_DEPTH = 1

/**
 * All Media docs tagged with any of the given category IDs, newest first. An empty/omitted
 * list returns every Media doc — used by blocks that show "all media" until categories narrow it.
 *
 * Server-only: pulls in the Payload local API, so this stays in its own module — importing it
 * from a file that a 'use client' component also imports (e.g. `media.ts`) would drag Node-only
 * deps like `fs` into the client bundle.
 */
export async function getMediaByCategories(categoryIds?: (number | string)[]): Promise<Media[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'media',
    where: categoryIds?.length ? { category: { in: categoryIds } } : {},
    depth: QUERY_DEPTH,
    limit: 500,
    sort: '-createdAt',
    overrideAccess: false,
    pagination: false,
  })

  return result.docs
}

/**
 * Every Media Category slug, in the order editors have dragged them into on the Media
 * Categories list (that collection has `orderable: true`) — used to sort gallery filter tabs
 * to match instead of falling back to media-appearance order.
 */
export async function getMediaCategoryOrder(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'media-categories',
    depth: 0,
    limit: 500,
    sort: '_order',
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter((slug): slug is string => Boolean(slug))
}
