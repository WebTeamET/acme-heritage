import { getPayload } from 'payload'

import type { Stay } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One stay by slug via the Local API. */
export async function getStayBySlug(slug: string): Promise<Stay | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'stays',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All stay slugs for `generateStaticParams`. */
export async function getAllStaySlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'stays',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
