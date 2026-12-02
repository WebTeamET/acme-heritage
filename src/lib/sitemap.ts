import type { MetadataRoute } from 'next'
import { getPayload, type CollectionSlug } from 'payload'

import { comingSoonSlug } from '@/config/site.config'
import { CONTENT_ROUTES, contentPath } from '@/lib/contentRoutes'
import { absoluteURL } from '@/lib/serverUrl'
import { withTrailingSlash } from '@/lib/trailingSlash'
import config from '@/payload.config'

/**
 * Builds the sitemap entry list from the CMS, for src/app/sitemap.ts.
 *
 * Read at REQUEST time, not build time, so a content edit is in the sitemap immediately rather
 * than at the next deploy — which is also why `next-sitemap` was rejected for this stack: it emits
 * a static `public/sitemap.xml`, and a static file is served straight off Cloudflare's Assets
 * binding without invoking the Worker, so it could neither stay fresh nor vary by host.
 */

/** Matches the shape the queries below `select`, for every content collection. */
type SitemapDoc = { slug?: string | null; updatedAt?: string | null }

/**
 * Routes with no CMS document behind them, so nothing can supply a `lastModified`.
 *
 * `/enquire` is the enquiry index (src/app/(frontend)/enquire/page.tsx). `/thank-you` is
 * deliberately absent: it is a post-submission utility page with no standalone search value.
 */
const STATIC_ROUTES: readonly string[] = ['/enquire']

/** Matches the `limit` the `getAll*Slugs` helpers use. Well inside the 50,000-URL sitemap cap. */
const MAX_DOCS = 1000

/** Page slugs kept out of the sitemap. See `comingSoonSlug` in src/config/site.config.ts. */
const EXCLUDED_PAGE_SLUGS: readonly string[] = [comingSoonSlug]

/** `updatedAt` is always set by Payload, but it is optional in the generated types. */
function lastModified(doc: SitemapDoc): Date | undefined {
  return doc.updatedAt ? new Date(doc.updatedAt) : undefined
}

export async function buildSitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config: await config })

  const findSlugs = async (collection: CollectionSlug, where?: Record<string, unknown>) => {
    const result = await payload.find({
      collection,
      where,
      depth: 0,
      limit: MAX_DOCS,
      pagination: false,
      overrideAccess: false,
      select: { slug: true, updatedAt: true },
    })

    return result.docs as SitemapDoc[]
  }

  const [pages, ...contentSets] = await Promise.all([
    // Pages is the one collection with drafts enabled, so it is filtered explicitly rather than
    // relying on its access control — mirroring `getAllPageSlugs` in src/lib/pages.ts.
    findSlugs('pages', { _status: { equals: 'published' } }),
    ...CONTENT_ROUTES.map((route) => findSlugs(route.collection)),
  ])

  const entries: MetadataRoute.Sitemap = []

  for (const page of pages) {
    const slug = page.slug
    if (!slug || EXCLUDED_PAGE_SLUGS.includes(slug)) continue

    entries.push({
      url: absoluteURL(contentPath('pages', slug)),
      lastModified: lastModified(page),
    })
  }

  CONTENT_ROUTES.forEach((route, index) => {
    for (const doc of contentSets[index] ?? []) {
      if (!doc.slug) continue

      entries.push({
        url: absoluteURL(contentPath(route.collection, doc.slug)),
        lastModified: lastModified(doc),
      })
    }
  })

  for (const path of STATIC_ROUTES) {
    entries.push({ url: absoluteURL(withTrailingSlash(path)) })
  }

  return entries
}
