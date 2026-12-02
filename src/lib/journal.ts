import { getPayload } from 'payload'

import type { Journal } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One journal entry by slug via the Local API. */
export async function getJournalBySlug(slug: string): Promise<Journal | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'journal',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All journal slugs for `generateStaticParams`. */
export async function getAllJournalSlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'journal',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
