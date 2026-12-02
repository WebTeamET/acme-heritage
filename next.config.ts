import { withPayload } from '@payloadcms/next/withPayload'

import { INDEXABLE_HOST_PATTERN, NOINDEX_HEADER, NOINDEX_VALUE } from './src/lib/indexing'
import { hasUnresolvedWorkersSubdomain } from './src/lib/serverUrl'
import { resolveCustomDomainOrigins } from './src/lib/wranglerRoutes'

// Which environments have a custom domain SET UP, read from the `routes` blocks in wrangler.jsonc.
// A Worker cannot read wrangler.jsonc at runtime, so both environments' origins are resolved here
// and inlined via `env` below; APP_ENV picks between them at request time. Absent = not set up yet,
// and src/lib/serverUrl.ts falls back to the `*.workers.dev` origin. See src/lib/wranglerRoutes.ts.
const customDomainOrigins = resolveCustomDomainOrigins()

if (hasUnresolvedWorkersSubdomain()) {
  console.warn(
    '[next.config] site.workersSubdomain is still the placeholder, so the pre-launch *.workers.dev ' +
      'origin cannot be derived and the build falls back to assuming the custom domain is live. ' +
      'Media, admin CSRF, live preview and reset links will point at a host that may not resolve. ' +
      'Patch it in src/config/site.config.ts (see docs/BUILD-HANDBOOK.md).',
  )
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Consumed by src/lib/serverUrl.ts. Only set for environments whose custom domain is live, so an
  // unset value is meaningful — do not give these defaults.
  env: {
    ...(customDomainOrigins.production && { SITE_ORIGIN_PRODUCTION: customDomainOrigins.production }),
    ...(customDomainOrigins.staging && { SITE_ORIGIN_STAGING: customDomainOrigins.staging }),
  },
  images: {
    // Next's image optimiser is switched off, and `next/image` renders its `src` verbatim.
    //
    // Two independent reasons, both structural:
    //   1. There is nothing to optimise. Workers cannot run sharp, so the Media collection forbids
    //      `imageSizes` and crops (see src/collections/Media.ts) — every variant would be the
    //      original at a different CSS size.
    //   2. The optimiser cannot reach our media anyway. OpenNext's /_next/image handler resolves a
    //      RELATIVE url through `env.ASSETS.fetch()`, which serves static assets only, so
    //      `/api/media/file/...` 404s; an ABSOLUTE url is rejected 400 unless it matches
    //      `remotePatterns`, which would re-pin the build to one origin. (An earlier
    //      `localPatterns: ['/api/media/file/**']` here implied this path worked. It never did.)
    //
    // Real resizing means a Cloudflare Images binding (`env.IMAGES`), which works on
    // `*.workers.dev` too — a billed upgrade, recorded in docs/UPGRADING.md.
    unoptimized: true,
  },
  // Packages with Cloudflare Workers (workerd) specific code
  // Read more: https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: ['jose', 'pg-cloudflare'],

  // Public URLs end in `/`. `trailingSlash` makes next/link and router.push emit the slash;
  // `skipTrailingSlashRedirect` stops Next 308'ing EVERY path (the admin and Payload REST API
  // included) so src/middleware.ts can redirect public documents only. See src/lib/trailingSlash.ts.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,

  /**
   * Keep every non-live host out of the search index.
   *
   * `missing` inverts the matcher: the header is applied when the request Host does NOT match
   * INDEXABLE_HOST_PATTERN — i.e. on the `*.workers.dev` URLs, the `staging.` subdomain and
   * localhost, but never on the apex or `www`. Host-based rather than APP_ENV-based because the
   * production Worker is live on `*.workers.dev` long before the custom domain is delegated;
   * src/lib/indexing.ts has the full reasoning.
   *
   * Does NOT cover `/_next/static/*` or other assets served straight off the Assets binding —
   * those bypass the Worker entirely (public/_headers exists for that reason). Only crawlable
   * documents matter here, and those all route through the Worker.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        missing: [{ type: 'host' as const, value: INDEXABLE_HOST_PATTERN }],
        headers: [{ key: NOINDEX_HEADER, value: NOINDEX_VALUE }],
      },
    ]
  },

  // Your Next.js config here
  webpack: (webpackConfig: any) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
