import { getPayload } from 'payload'

import type { Journey } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One journey by slug via the Local API. */
export async function getJourneyBySlug(slug: string): Promise<Journey | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'journeys',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All journey slugs for `generateStaticParams`. */
export async function getAllJourneySlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'journeys',
    where: { _status: { equals: 'published' } },
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
