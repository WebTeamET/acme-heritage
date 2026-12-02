import { headers } from 'next/headers'

import { isIndexableHost } from '@/lib/indexing'
import { absoluteURL } from '@/lib/serverUrl'

/**
 * Host-aware robots.txt.
 *
 * A route handler rather than the `robots.ts` metadata convention, because `MetadataRoute.Robots`
 * cannot emit arbitrary lines and we need to advertise /llms.txt. There is no standard robots.txt
 * directive for llms.txt, so it is referenced as a comment (crawlers ignore comments; RFC 9309).
 *
 * MUST live at the `src/app/` root, NOT inside the `(frontend)` route group, so it is served at
 * `/robots.txt` without passing through the frontend layout.
 *
 * MUST stay dynamic. A statically prerendered robots.txt is emitted into `.open-next/assets/`,
 * where Cloudflare's Assets binding serves it directly WITHOUT invoking the Worker — so it could
 * neither vary by host nor pick up the `X-Robots-Tag` header from next.config.ts. (public/_headers
 * exists precisely because `/_next/static/*` bypasses the Worker the same way.)
 */
export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  const host = (await headers()).get('host')

  // Crawling is deliberately ALLOWED even on preview hosts. A crawler has to be able to fetch a
  // page to see `X-Robots-Tag: noindex` and drop the URL; `Disallow: /` would hide the directive
  // and can leave URL-only listings stuck in the index indefinitely.
  const lines = ['User-Agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/']

  if (isIndexableHost(host)) {
    // Declared ONLY on indexable hosts, so a preview host never advertises the live domain's
    // sitemap or llms.txt. Built from the resolved origin (not `site.domain`) so the URLs match the
    // host actually being served — see src/lib/serverUrl.ts.
    lines.push(
      '',
      `Sitemap: ${absoluteURL('/sitemap.xml')}`,
      '',
      `# LLMs: ${absoluteURL('/llms.txt')}`,
    )
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
