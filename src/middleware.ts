import { NextResponse, type NextRequest } from 'next/server'
import { getCloudflareContext } from '@opennextjs/cloudflare'

import { comingSoonHosts, comingSoonSlug } from './config/site.config'
import { normaliseRedirectPath, REDIRECTS_KV_KEY, type RedirectMap } from './lib/redirects'
import { needsTrailingSlash, stripTrailingSlash, withTrailingSlash } from './lib/trailingSlash'

/** The Pages slug a coming-soon host serves at its root. */
const COMING_SOON_PATH = `/${comingSoonSlug}`

/**
 * Paths that stay reachable on a coming-soon host. Everything not listed is either sent back to
 * `/` (stray links, old bookmarks) or 404'd (the admin and the rest of the Payload API), so a URL
 * shared at an event exposes one page and nothing else of the in-progress build.
 *
 * `/api/media/` and `/assets/` carry the page's images; `/api/form-submissions` is the endpoint
 * RenderForm posts the enquiry to; `/thank-you` is where it redirects afterwards.
 */
const COMING_SOON_ALLOWED = [
  /^\/_next\//,
  /^\/assets\//,
  /^\/api\/media\//,
  /^\/api\/form-submissions$/,
  /^\/favicon\.ico$/,
  /^\/robots\.txt$/,
  /^\/thank-you\/?$/,
]

/** True for the hosts listed in `comingSoonHosts`. Port-tolerant, like `isIndexableHost`. */
function isComingSoonHost(host: string | null | undefined): boolean {
  if (!host) return false
  return comingSoonHosts.includes(host.split(':')[0].toLowerCase())
}

/** True for the admin app and the Payload API, whose paths bypass the CMS redirect map. */
function isPayloadPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/')
}

/**
 * Path gate for a coming-soon host. Returns a response to send, or `undefined` to continue.
 *
 * The root is REWRITTEN rather than redirected so the page keeps the bare hostname as its URL —
 * what gets shared at the event. A rewrite does not re-enter middleware, so requests arriving
 * directly at `/coming-soon` can safely be folded back onto `/` to keep one canonical URL.
 */
function gateComingSoon(request: NextRequest): NextResponse | undefined {
  const { pathname } = request.nextUrl

  if (stripTrailingSlash(pathname) === COMING_SOON_PATH) {
    return NextResponse.redirect(new URL('/', request.url), 308)
  }

  if (pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = COMING_SOON_PATH
    return NextResponse.rewrite(url)
  }

  if (COMING_SOON_ALLOWED.some((allowed) => allowed.test(pathname))) return undefined

  // The admin and the remaining API routes must not be discoverable on a shared link. 404 rather
  // than redirect: a redirect to `/` would confirm the path exists.
  if (isPayloadPath(pathname)) return new NextResponse(null, { status: 404 })

  return NextResponse.redirect(new URL('/', request.url), 307)
}

/**
 * 308 a public document path to its trailing-slash form, keeping the query string. Next's own
 * slash redirect is switched off (`skipTrailingSlashRedirect` in next.config.ts) so it never
 * touches the admin or the API; this is its replacement for everything else.
 */
function addTrailingSlash(request: NextRequest): NextResponse | undefined {
  const { pathname } = request.nextUrl
  if (pathname.startsWith('/_next/') || !needsTrailingSlash(pathname)) return undefined

  // A plain URL, not `nextUrl.clone()`: NextURL re-strips the slash when it serialises.
  const url = new URL(request.url)
  url.pathname = `${pathname}/`
  return NextResponse.redirect(url, 308)
}

/**
 * Three jobs, in order:
 *
 *  1. Gate the coming-soon hosts down to a single page (see `gateComingSoon`).
 *  2. Serve CMS-managed redirects from a single KV read (no per-request D1 query). The map is
 *     written by the redirects collection hooks (see src/lib/redirects.ts). Fails open: any error
 *     or a missing binding simply continues to the route. Runs before step 3 so an old URL costs
 *     one hop, not two — relative destinations are slashed here for the same reason.
 *  3. Add the trailing slash to public document paths (see `addTrailingSlash`).
 */
export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl

  if (isComingSoonHost(request.headers.get('host'))) {
    const gated = gateComingSoon(request)
    if (gated) return gated
  }

  // The redirect map only ever contains document paths, so skip the KV read for the admin and the
  // API. Those are in the matcher solely so the gate above can 404 them on a coming-soon host.
  if (isPayloadPath(pathname)) return NextResponse.next()

  try {
    const { env } = await getCloudflareContext({ async: true })
    const map = await env.KV?.get<RedirectMap>(REDIRECTS_KV_KEY, 'json')
    const entry = map?.[normaliseRedirectPath(pathname)]
    if (entry) {
      const destination = entry.to.startsWith('http')
        ? entry.to
        : new URL(withTrailingSlash(entry.to), request.url).toString()
      return NextResponse.redirect(destination, entry.status)
    }
  } catch {
    // No Cloudflare context / KV unavailable — continue without redirecting.
  }

  return addTrailingSlash(request) ?? NextResponse.next()
}

export const config = {
  // Widened from the original `(?!api|admin|...)` so the coming-soon gate can reach the admin and
  // the Payload API and 404 them. Next internals and the favicon still bypass middleware entirely.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
