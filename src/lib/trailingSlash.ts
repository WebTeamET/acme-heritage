/**
 * Trailing-slash URL policy for the public site.
 *
 * Every public document URL ends in `/` (`/stay/`, `/stay/lodge/`). next.config.ts sets
 * `trailingSlash: true` so `next/link` and `router.push` emit the slash, but pairs it with
 * `skipTrailingSlashRedirect` so the admin and the Payload REST API are never 308'd — the slash
 * redirect for documents is done in src/middleware.ts instead, using `needsTrailingSlash`.
 *
 * Hrefs rendered as plain `<a>` (Button `as="a"`) and URLs we publish (sitemap, SEO plugin) do not
 * pass through Next's normaliser, so they go through `withTrailingSlash` at the source to avoid a
 * redirect hop per click and a non-canonical URL in the index.
 *
 * Kept free of Node/Payload imports: middleware and client components use it.
 */

/** Last path segment looks like a file (`robots.txt`, `hero.jpg`) — never slash those. */
const FILE_SEGMENT = /\/[^/]+\.[a-z0-9]+$/i

/** True for a root-relative pathname that should gain a trailing slash. */
export function needsTrailingSlash(pathname: string): boolean {
  return pathname !== '/' && !pathname.endsWith('/') && !FILE_SEGMENT.test(pathname)
}

/**
 * Adds the trailing slash to an internal root-relative href, keeping any query or hash.
 * External URLs, `#`, `mailto:`/`tel:`, protocol-relative URLs and file paths are returned as is.
 */
export function withTrailingSlash(href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href

  const suffixStart = href.search(/[?#]/)
  const path = suffixStart === -1 ? href : href.slice(0, suffixStart)
  const suffix = suffixStart === -1 ? '' : href.slice(suffixStart)

  return needsTrailingSlash(path) ? `${path}/${suffix}` : href
}

/** Strips trailing slashes (except the root) so pathnames and CMS urls compare either way. */
export function stripTrailingSlash(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname
}
