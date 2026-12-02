import { draftMode } from 'next/headers'
import { getPayload } from 'payload'

import type { Page } from '@/payload-types'
import config from '@/payload.config'
import { HOME_SLUG, HOME_SLUGS, isHomeSlug } from '@/lib/contentRoutes'

export { HOME_SLUG, isHomeSlug }

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

export function resolvePageSlug(segments?: string[]): string {
  return segments?.join('/') || HOME_SLUG
}

/** One page by slug via the Local API; returns drafts only when Next draft mode is on. */
export async function getPageBySlug(slug: string): Promise<Page | null> {
  const { isEnabled: isDraft } = await draftMode()
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'pages',
    where: isHomeSlug(slug)
      ? { or: HOME_SLUGS.map((value) => ({ slug: { equals: value } })) }
      : { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    draft: isDraft,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** Published slugs for `generateStaticParams`. */
export async function getAllPageSlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'pages',
    where: { _status: { equals: 'published' } },
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
