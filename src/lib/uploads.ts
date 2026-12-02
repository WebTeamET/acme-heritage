import type { CollectionAfterReadHook } from 'payload'

/**
 * Root-relative media URLs.
 *
 * Payload stores an upload's `url` relative but emits it ABSOLUTE on read, joined against
 * `config.serverURL` (payload/uploads/generateFilePathOrURL). That bakes one origin into every
 * image on the page, so media 404s the moment the site is reached on any other host — which is
 * every host before launch: both `*.workers.dev` Workers, every per-version preview URL, and
 * localhost. It is how the first client site shipped with images pointing at a `staging.<domain>`
 * that had no DNS.
 *
 * Media is always served by this same Worker (the R2 adapter's static handler on
 * `/api/media/file/...`), so the origin carries no information — dropping it makes every media URL
 * correct on every host, permanently, with no configuration. Absolute URLs are still needed for
 * Open Graph and canonical tags; `metadataBase` in the root layout absolutises those, and
 * `absoluteURL()` in src/lib/serverUrl.ts covers the rest.
 *
 * Origin-agnostic and idempotent: an already-relative value passes through untouched, so the hook
 * is safe to re-run and safe to keep after the custom domain goes live.
 */
export const relativeUploadURLs: CollectionAfterReadHook = ({ doc }) => {
  if (!doc || typeof doc !== 'object') return doc

  doc.url = toRelativeURL(doc.url)
  doc.thumbnailURL = toRelativeURL(doc.thumbnailURL)

  // `imageSizes` is forbidden on this stack (no sharp on Workers), so `sizes` is empty today.
  // Handled anyway so a future Cloudflare Images resize path inherits the same behaviour.
  if (doc.sizes && typeof doc.sizes === 'object') {
    for (const size of Object.values(doc.sizes as Record<string, { url?: unknown }>)) {
      if (size && typeof size === 'object') size.url = toRelativeURL(size.url)
    }
  }

  return doc
}

/**
 * Strip the origin from an absolute URL, leaving `pathname + search`. Non-strings, relative values
 * and unparseable strings are returned unchanged.
 */
export function toRelativeURL<T>(value: T): T | string {
  if (typeof value !== 'string' || !value) return value
  try {
    const { pathname, search } = new URL(value)
    return `${pathname}${search}`
  } catch {
    // Already relative (or not a URL at all) — `new URL` throws without a base.
    return value
  }
}
