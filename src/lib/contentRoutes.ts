import type { CollectionSlug } from 'payload'

import { withTrailingSlash } from './trailingSlash'

// Kept free of any `@/payload.config` import so payload.config.ts itself can use it (the SEO
// plugin's `generateURL`) without a circular import.

export const HOME_SLUG = 'home'

/** Slugs that all resolve to the landing page, so `/` works whichever the editor saved. */
export const HOME_SLUGS = [HOME_SLUG, '/', '']

export function isHomeSlug(slug: string): boolean {
  return HOME_SLUGS.includes(slug)
}

/**
 * Route prefix each content collection is served under, keyed by its Payload collection slug.
 *
 * Mirrors the folders in `src/app/(frontend)` one-for-one. A NEW content route needs a line here
 * or its documents silently never reach the sitemap — there is no way to derive the mapping,
 * because the route folder name and the collection slug deliberately differ (`stays` → `/stay`,
 * `enquiries` → `/enquire`).
 */
export const CONTENT_ROUTES: readonly { collection: CollectionSlug; prefix: string }[] = [
  { collection: 'stays', prefix: 'stay' },
  { collection: 'dining', prefix: 'dining' },
  { collection: 'wellness', prefix: 'wellness' },
  { collection: 'experiences', prefix: 'experiences' },
  { collection: 'events', prefix: 'events' },
  { collection: 'journeys', prefix: 'journeys' },
  { collection: 'offers', prefix: 'offers' },
  { collection: 'journal', prefix: 'journal' },
  { collection: 'our-story', prefix: 'our-story' },
  { collection: 'enquiries', prefix: 'enquire' },
]

/** Root-relative public path of a document: `/stay/<slug>/`, `/<slug>/` for pages, `/` for home. */
export function contentPath(collection: string | undefined, slug: string): string {
  const route = CONTENT_ROUTES.find((entry) => entry.collection === collection)
  if (route) return withTrailingSlash(`/${route.prefix}/${slug}`)
  return isHomeSlug(slug) ? '/' : withTrailingSlash(`/${slug}`)
}
