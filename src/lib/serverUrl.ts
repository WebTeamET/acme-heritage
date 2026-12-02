import { site } from '../config/site.config'
import { APP_ENV, type AppEnv } from './env'

/** Sentinel left in site.config.ts until `pnpm setup:cloudflare` discovers the real subdomain. */
const WORKERS_SUBDOMAIN_PLACEHOLDER = 'WORKERS_SUBDOMAIN'

/**
 * Absolute origin of the site for the current environment. Used for Payload's `serverURL` (which
 * seeds the CSRF allow-list), live-preview URLs, SEO canonical/OG tags and password-reset links.
 *
 * Resolution order:
 *   1. `NEXT_PUBLIC_SERVER_URL` — explicit manual override (e.g. a one-off preview URL).
 *   2. The custom-domain origin for this APP_ENV — set ONLY when that environment's `routes` block
 *      is uncommented in wrangler.jsonc, i.e. the domain has actually been set up.
 *   3. `https://<slug>[-staging].<workersSubdomain>.workers.dev` — the pre-launch default.
 *   4. `http://localhost:3000`.
 *
 * Steps 2 and 3 are the correction to the original design, which derived the origin from
 * `site.domain` alone and so asserted the custom domain was live from the very first deploy. Both
 * Workers run on `*.workers.dev` for most of a build (see docs/BUILD-HANDBOOK.md), so that origin
 * pointed at a host with no DNS — which 404'd every image, stripped the admin auth cookie on
 * mutations, and broke live preview and reset emails.
 *
 * SITE_ORIGIN_* are computed at BUILD time by next.config.ts from wrangler.jsonc (see
 * src/lib/wranglerRoutes.ts) and inlined, because a Worker cannot read wrangler.jsonc at runtime.
 * Both environments' origins are inlined and APP_ENV picks between them at request time.
 */
export function getServerURL(): string {
  return resolveServerURL({
    appEnv: APP_ENV,
    override: process.env.NEXT_PUBLIC_SERVER_URL,
    customOrigins: {
      production: process.env.SITE_ORIGIN_PRODUCTION,
      staging: process.env.SITE_ORIGIN_STAGING,
    },
  })
}

/** Join a root-relative path onto the current origin. Media URLs are relative by design (see
 *  src/lib/uploads.ts); use this for the places that genuinely need an absolute URL and are not
 *  covered by the root layout's `metadataBase` — JSON-LD, emails, a future sitemap. */
export function absoluteURL(path: string): string {
  return new URL(path, getServerURL()).toString()
}

/**
 * Origins permitted to send the admin auth cookie on mutating requests (Payload `config.csrf`).
 * Must include every host the admin is reached on, otherwise Payload's CSRF protection strips the
 * cookie and the request runs unauthenticated — manifesting as "Unauthorized" on server actions.
 *
 * Production serves the apex, `www` and the Cloudflare for SaaS host, so allow all three.
 */
export function getCSRFOrigins(): string[] {
  const origins = new Set<string>([getServerURL()])

  if (APP_ENV === 'local') {
    origins.add('http://localhost:3000')
    origins.add('http://192.168.11.13:3000')
    return [...origins]
  }

  const workersDev = workersDevOrigin(APP_ENV)
  if (workersDev) origins.add(workersDev)

  if (APP_ENV === 'production') {
    origins.add(`https://${site.domain}`)
    origins.add(`https://www.${site.domain}`)
    origins.add(`https://${site.saasHost}`)
  } else if (APP_ENV === 'staging') {
    origins.add(`https://staging.${site.domain}`)
  } else {
    origins.add(`https://staging.${site.domain}`)
  }

  return [...origins]
}

/**
 * Pure resolution logic, extracted so it can be tested without a Next build (the SITE_ORIGIN_*
 * values only exist inside one).
 */
export function resolveServerURL({
  appEnv,
  override,
  customOrigins,
  slug = site.slug,
  workersSubdomain = site.workersSubdomain,
  domain = site.domain,
}: {
  appEnv: AppEnv
  override?: string
  customOrigins?: { production?: string; staging?: string }
  slug?: string
  workersSubdomain?: string
  domain?: string
}): string {
  if (override) return override
  if (appEnv === 'local') return 'http://localhost:3000'

  const customDomain = appEnv === 'production' ? customOrigins?.production : customOrigins?.staging
  if (customDomain) return customDomain

  return workersDevOrigin(appEnv, slug, workersSubdomain) ?? fallbackDomainOrigin(appEnv, domain)
}

/**
 * `https://<worker-name>.<subdomain>.workers.dev`. The worker names mirror wrangler.jsonc
 * (`<slug>` and `<slug>-staging`). Undefined when the subdomain has not been patched in yet.
 */
function workersDevOrigin(
  appEnv: AppEnv,
  slug: string = site.slug,
  workersSubdomain: string = site.workersSubdomain,
): string | undefined {
  if (appEnv === 'local') return undefined
  if (!workersSubdomain || workersSubdomain === WORKERS_SUBDOMAIN_PLACEHOLDER) return undefined
  const workerName = appEnv === 'staging' ? `${slug}-staging` : slug
  return `https://${workerName}.${workersSubdomain}.workers.dev`
}

/**
 * Last resort for a clone whose `workersSubdomain` was never patched: the original `site.domain`
 * derivation. Wrong before the domain is live, but it is the pre-existing behaviour rather than a
 * new failure mode, and next.config.ts warns at build time when it is reached.
 */
function fallbackDomainOrigin(appEnv: AppEnv, domain: string = site.domain): string {
  return appEnv === 'production' ? `https://www.${domain}` : `https://staging.${domain}`
}

/** True when `workersSubdomain` is still the placeholder. Surfaced as a build-time warning. */
export function hasUnresolvedWorkersSubdomain(): boolean {
  // Widened to `string` deliberately: `site` is `as const`, so on a clone that has been set up
  // TypeScript narrows `site.workersSubdomain` to its literal and rejects the comparison against
  // the placeholder as a no-overlap error. The check must still run at runtime.
  const configured: string = site.workersSubdomain
  return !configured || configured === WORKERS_SUBDOMAIN_PLACEHOLDER
}
