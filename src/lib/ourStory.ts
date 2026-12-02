import { getPayload } from 'payload'

import type { OurStory } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One Our Story entry by slug via the Local API. */
export async function getOurStoryBySlug(slug: string): Promise<OurStory | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'our-story',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All Our Story slugs for `generateStaticParams`. */
export async function getAllOurStorySlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'our-story',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
