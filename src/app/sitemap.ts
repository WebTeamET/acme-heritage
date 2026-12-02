import type { MetadataRoute } from 'next'

import { buildSitemap } from '@/lib/sitemap'

/**
 * CMS-driven sitemap.xml.
 *
 * MUST live at the `src/app/` root, NOT inside the `(frontend)` route group — Next resolves
 * metadata-route conventions (robots.ts, sitemap.ts) only from the root app segment; inside a
 * route group the file is silently ignored and /sitemap.xml returns 404. Same constraint as
 * src/app/robots.ts, and the reason it sits beside it.
 *
 * MUST stay dynamic, for the same two reasons as robots.ts plus one of its own:
 *   1. A statically prerendered sitemap is emitted into `.open-next/assets/`, where Cloudflare's
 *      Assets binding serves it WITHOUT invoking the Worker — so it would bypass both
 *      src/middleware.ts (which is what keeps it off the coming-soon hosts) and the
 *      `X-Robots-Tag` rule in next.config.ts.
 *   2. Prerendering it would freeze the URL list at deploy time; a page published in the admin
 *      would not appear until the next deploy.
 *   3. `buildSitemap` reads D1 through the Payload Local API, which needs a request context.
 *
 * Host handling is inherited, not re-implemented here:
 *   - Coming-soon hosts never reach this route at all — `/sitemap.xml` is absent from
 *     `COMING_SOON_ALLOWED` in src/middleware.ts, so it is redirected to `/`.
 *   - Preview hosts (`*.workers.dev`, `staging.`) do serve it, deliberately: it is reviewable
 *     there, src/app/robots.ts never advertises it off an indexable host, and every URL it lists
 *     answers with `X-Robots-Tag: noindex, nofollow` on those hosts anyway.
 */
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildSitemap()
}
