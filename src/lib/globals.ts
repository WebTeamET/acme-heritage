import { getPayload } from 'payload'

import type { EnquirePageSetting, SiteConfig, SiteFooter, SiteHeader } from '@/payload-types'
import config from '@/payload.config'

/** Populates uploads and relationships (e.g. NavigationLinks.pageReference) one level deep. */
const QUERY_DEPTH = 2

export async function getSiteHeader(): Promise<SiteHeader> {
  const payload = await getPayload({ config: await config })
  return payload.findGlobal({ slug: 'site-header', depth: QUERY_DEPTH, overrideAccess: false })
}

export async function getSiteFooter(): Promise<SiteFooter> {
  const payload = await getPayload({ config: await config })
  return payload.findGlobal({ slug: 'site-footer', depth: QUERY_DEPTH, overrideAccess: false })
}

export async function getSiteConfig(): Promise<SiteConfig> {
  const payload = await getPayload({ config: await config })
  return payload.findGlobal({ slug: 'site-config', depth: QUERY_DEPTH, overrideAccess: false })
}

export async function getEnquirePageSettings(): Promise<EnquirePageSetting> {
  const payload = await getPayload({ config: await config })
  return payload.findGlobal({ slug: 'enquire-page-settings', depth: 0, overrideAccess: false })
}
