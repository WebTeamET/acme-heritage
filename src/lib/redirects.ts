import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'
import { getCloudflareContext } from '@opennextjs/cloudflare'

import { indexableHosts } from '@/config/site.config'
import { withTrailingSlash } from '@/lib/trailingSlash'

/**
 * KV-cached redirects.
 *
 * The redirects plugin stores edits in the `redirects` collection (managed by the
 * SEO specialist in the admin). On every change we rebuild a compact lookup map and
 * write it to Cloudflare KV under a single key. `src/middleware.ts` then resolves each
 * request with one O(1) KV read — no per-request D1 query.
 */
export const REDIRECTS_KV_KEY = 'redirects:map'

export type RedirectEntry = { to: string; status: number }
export type RedirectMap = Record<string, RedirectEntry>

/**
 * Canonical lookup key for a redirect path, applied both when writing the map and in middleware.
 *
 * Editors and CSV imports paste `from` in many shapes — full URLs from the old site, trailing
 * slashes, query strings, mixed case, percent-encoding. Requests arrive with or without a trailing
 * slash (public URLs end in `/`; see src/lib/trailingSlash.ts), so matching is on the bare,
 * lower-cased, decoded path with no trailing slash.
 */
export function normaliseRedirectPath(value: string): string {
  let path = value.trim()
  try {
    path = new URL(path, 'http://x').pathname
  } catch {
    // Not parseable as a URL — use the raw value.
  }
  try {
    path = decodeURI(path)
  } catch {
    // Malformed escape sequence — keep as is.
  }
  path = path.toLowerCase().replace(/\/+$/, '')
  return path.startsWith('/') ? path : `/${path}`
}

/** Resolve a redirect doc's `to` group into an absolute-or-relative destination path. */
async function resolveDestination(to: unknown, payload: Payload): Promise<string | null> {
  if (!to || typeof to !== 'object') return null
  const group = to as { url?: string; reference?: { relationTo: string; value: unknown } }

  if (group.url) return group.url

  const ref = group.reference
  if (!ref?.value) return null

  // Already-populated doc, or an id we resolve.
  const doc =
    typeof ref.value === 'object'
      ? (ref.value as { slug?: string })
      : ((await payload
          .findByID({ collection: ref.relationTo as 'pages', id: ref.value as string })
          .catch((): null => null)) as { slug?: string } | null)

  if (!doc?.slug) return null
  return doc.slug === 'home' ? '/' : `/${doc.slug}`
}

/**
 * Gives a destination its trailing slash (see src/lib/trailingSlash.ts) so a redirect lands in one
 * hop. Covers root-relative paths and absolute URLs on our own hosts — editors paste both. Other
 * sites' URLs are left exactly as entered.
 */
export function slashDestination(to: string): string {
  if (!to.startsWith('http')) return withTrailingSlash(to)
  try {
    const url = new URL(to)
    if (!indexableHosts.includes(url.hostname)) return to
    url.pathname = withTrailingSlash(url.pathname)
    return url.toString()
  } catch {
    return to
  }
}

/** Read every redirect, build the lookup map, and write it to KV. */
export async function syncRedirectsToKV(payload: Payload): Promise<void> {
  let kv: KVNamespace | undefined
  try {
    const { env } = await getCloudflareContext({ async: true })
    kv = env.KV
  } catch {
    // No Cloudflare context (e.g. CLI migrate) — nothing to sync.
    return
  }
  if (!kv) return

  const { docs } = await payload.find({
    collection: 'redirects',
    limit: 0, // all
    depth: 1,
    pagination: false,
  })

  const map: RedirectMap = {}
  for (const doc of docs as Array<{ from?: string; to?: unknown; type?: string }>) {
    if (!doc.from) continue
    const destination = await resolveDestination(doc.to, payload)
    if (!destination) continue
    const to = slashDestination(destination)
    const from = normaliseRedirectPath(doc.from)
    // `type` is the redirect status chosen in the admin (301/302/303/307/308); default 301.
    const status = Number(doc.type) || 301
    map[from] = { to, status }
  }

  await kv.put(REDIRECTS_KV_KEY, JSON.stringify(map))
}

export const syncRedirectsAfterChange: CollectionAfterChangeHook = async ({ req }) => {
  await syncRedirectsToKV(req.payload)
}

export const syncRedirectsAfterDelete: CollectionAfterDeleteHook = async ({ req }) => {
  await syncRedirectsToKV(req.payload)
}
