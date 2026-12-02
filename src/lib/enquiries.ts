import { getPayload } from 'payload'

import type { Enquiry } from '@/payload-types'
import config from '@/payload.config'

/** Populates the `form` relationship (and its nested field-group blocks) without a third level. */
const QUERY_DEPTH = 2

/** One enquiry type by slug via the Local API. */
export async function getEnquiryBySlug(slug: string): Promise<Enquiry | null> {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'enquiries',
    where: { slug: { equals: slug } },
    depth: QUERY_DEPTH,
    limit: 1,
    overrideAccess: false,
    pagination: false,
  })
  return result.docs[0] ?? null
}

/** All enquiry types for the `/enquire` index page, ordered for display. Populates `form` — the
 *  index row's description and CTA label come from the linked Form's own fields. */
export async function getAllEnquiries(): Promise<Enquiry[]> {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'enquiries',
    where: { showOnEnquirePage: { equals: true } },
    depth: 1,
    limit: 1000,
    pagination: false,
    overrideAccess: false,
    sort: 'order',
  })
  return result.docs
}

/** All enquiry slugs for `generateStaticParams`. */
export async function getAllEnquirySlugs(): Promise<string[]> {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'enquiries',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })
  return result.docs.map((doc) => doc.slug).filter(Boolean)
}
