import { getPayload } from 'payload'

import type { Wellness } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One wellness offering by slug via the Local API. */
export async function getWellnessBySlug(slug: string): Promise<Wellness | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'wellness',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All wellness slugs for `generateStaticParams`. */
export async function getAllWellnessSlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'wellness',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
