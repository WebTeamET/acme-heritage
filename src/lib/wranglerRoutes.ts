/**
 * BUILD-TIME ONLY. Node APIs and the `wrangler` devDependency — never import this from Worker
 * code. Its single consumer is next.config.ts, which inlines the result into the bundle as
 * SITE_ORIGIN_PRODUCTION / SITE_ORIGIN_STAGING for src/lib/serverUrl.ts to read at runtime.
 *
 * Answers one question: has the custom domain actually been set up for this environment?
 *
 * The `routes` blocks in wrangler.jsonc are the source of truth. In a pristine clone both are
 * commented out, and they are uncommented at launch once the zone is delegated — so their presence
 * IS the signal, and there is no separate flag to remember to flip. Comments are stripped when the
 * config is parsed, so a commented-out block reads as absent.
 */
import { experimental_readRawConfig } from 'wrangler'

/** Origins for the environments whose custom domain is live. Absent = not set up yet. */
export type CustomDomainOrigins = {
  production?: string
  staging?: string
}

type RawRoute = string | { pattern?: string; custom_domain?: boolean; zone_name?: string }

/**
 * Read wrangler.jsonc and return the custom-domain origin for each environment that has one.
 *
 * Never throws: on any read/parse failure it warns and returns `{}`, which makes serverUrl.ts fall
 * back to the `*.workers.dev` origins. That is the safe direction pre-launch. The launch checklist
 * (see README "Launch gate") verifies the live origin explicitly.
 */
export function resolveCustomDomainOrigins(): CustomDomainOrigins {
  let rawConfig: { routes?: RawRoute[]; env?: Record<string, { routes?: RawRoute[] }> }

  try {
    rawConfig = experimental_readRawConfig({ config: 'wrangler.jsonc' }).rawConfig
  } catch (error) {
    console.warn(
      `[serverUrl] Could not read wrangler.jsonc (${error instanceof Error ? error.message : error}). ` +
        'Falling back to the *.workers.dev origins.',
    )
    return {}
  }

  return {
    production: pickOrigin(rawConfig?.routes),
    staging: pickOrigin(rawConfig?.env?.staging?.routes),
  }
}

/**
 * Pick the canonical origin from a `routes` array. Production lists both the apex and `www`; `www`
 * is the canonical host (the apex → www 301 is set at the Cloudflare edge at launch), so it wins.
 * `custom_domain` routes count as-is. A zone route counts only when it is a whole-host pattern
 * (`host/*`, e.g. a Cloudflare for SaaS custom hostname) — anything with a path or a host wildcard
 * is not a usable origin.
 */
function pickOrigin(routes: RawRoute[] | undefined): string | undefined {
  if (!Array.isArray(routes)) return undefined

  const hosts = routes
    .filter((route): route is Exclude<RawRoute, string> => typeof route === 'object' && route !== null)
    .map((route) => {
      const pattern = route.pattern?.trim().toLowerCase()
      if (route.custom_domain === true) return pattern
      return route.zone_name && pattern?.endsWith('/*') ? pattern.slice(0, -2) : undefined
    })
    .filter((pattern): pattern is string => Boolean(pattern) && !pattern!.includes('/') && !pattern!.includes('*'))

  if (hosts.length === 0) return undefined
  return `https://${hosts.find((host) => host.startsWith('www.')) ?? hosts[0]}`
}
