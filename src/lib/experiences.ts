import { getPayload } from 'payload'

import type { Experience } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships inside blocks, without a third level of nesting. */
const QUERY_DEPTH = 2

/** One experience by slug via the Local API. */
export async function getExperienceBySlug(slug: string): Promise<Experience | null> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'experiences',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })

  return result.docs[0] ?? null
}

/** All experience slugs for `generateStaticParams`. */
export async function getAllExperienceSlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'experiences',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
