/**
 * Single source of truth for app-code brand identifiers.
 *
 * This is ONE of three files to edit when cloning the boilerplate for a new client:
 *   1. src/config/site.config.ts   ← this file (app + scripts: names, brand, emails)
 *   2. src/app/(frontend)/styles.css → @theme block (visual tokens: colours, fonts)
 *   3. wrangler.jsonc                → infrastructure (worker/db/bucket names, domains, IDs)
 *
 * Keep it dependency-free (plain constants) so both the Next.js app (imported via the
 * `@/` alias) and the tsx ops scripts (imported relatively from ../src) can consume it.
 *
 * NOTE: secrets never live here — they stay in .env / GitHub org / Cloudflare secrets.
 * The email values below are FALLBACKS only; runtime still prefers the env vars.
 */
export const site = {
  /** Lowercase, no spaces. Base for the worker / D1 / R2 names. Mirror in wrangler.jsonc. */
  slug: 'acmeheritage',
  /** Primary domain (apex). Mirror the routes in wrangler.jsonc. */
  domain: 'acmeheritage.com',
  /**
   * Cloudflare for SaaS target (the client keeps its nameservers and CNAMEs `www` here). Also serves
   * the site directly. Mirror the route in wrangler.jsonc. Not indexable.
   */
  saasHost: 'www.acmeheritage.com', // TODO: no SaaS host yet - mirrors www (a duplicate origin is deduped)
  /**
   * The Cloudflare account's `*.workers.dev` subdomain — the host both Workers answer on until the
   * custom domain is set up, which is most of a build. It is account-level (not in wrangler.jsonc),
   * so it has to live here; `pnpm setup:cloudflare` patches it. Combined with the worker name it
   * gives `https://<slug>[-staging].<workersSubdomain>.workers.dev`, which src/lib/serverUrl.ts
   * uses as the pre-launch origin. Left unpatched, the site falls back to assuming the custom
   * domain is live — which is what broke media on the first client build.
   */
  workersSubdomain: 'WORKERS_SUBDOMAIN', // TODO: patched by `pnpm setup:cloudflare`
  /** Display name — used as the SEO title suffix and the outbound email from-name. */
  brandName: 'Acme Heritage',
  /** Default document metadata (Next.js metadata API). */
  meta: {
    title: 'Acme Heritage',
    description: 'Acme Heritage — official website.',
  },
  /** Email fallbacks — used only when the corresponding env var is unset. */
  email: {
    /** Fallback when DEFAULT_FROM_EMAIL is unset. Must be on a Resend-verified domain. */
    defaultFrom: 'noreply@acmeheritage.com', // TODO: must be a Resend-verified domain
    /**
     * Fallback contact inbox when CONTACT_INBOX (and DEFAULT_FROM_EMAIL) are unset. Also where every
     * form-builder submission is emailed (src/lib/formNotification.ts) — forms have no per-form recipient.
     */
    contactInbox: 'info@acmeheritage.com', // TODO: confirm real inbox
    /** CC'd on every enquiry email (contact route + form notifications). Fallback when CONTACT_CC is unset. */
    contactCc: 'reservations@acmeheritage.com', // TODO: confirm real CC or leave unused
    /** Lead-capture inbox, BCC'd on every enquiry email. Fallback when LEADS_BCC is unset. */
    leadsBcc: 'leads@acmeheritage.com', // TODO: confirm real leads inbox
  },
  /** Google Tag Manager container, loaded on every front-end page (src/app/(frontend)/layout.tsx). */
  gtmId: 'GTM-XXXXXXX', // TODO: Acme's own GTM container - never reuse another client's
  /** Cloudflare account — fallback when the CLOUDFLARE_ACCOUNT_ID env var is unset. Patched by `pnpm setup:cloudflare`. */
  cloudflareAccountId: 'CLOUDFLARE_ACCOUNT_ID', // TODO: patched by `pnpm setup:cloudflare`, or set CLOUDFLARE_ACCOUNT_ID
} as const

/**
 * Hosts that are allowed into the search index. Every other host — the `*.workers.dev` URLs
 * (production, staging and the per-version preview URLs), the `staging.` subdomain, `localhost`
 * — is served `X-Robots-Tag: noindex, nofollow` by the `headers()` rule in next.config.ts.
 *
 * Gated on the request Host rather than `APP_ENV`; src/lib/indexing.ts documents why.
 *
 * Typed as `readonly string[]` rather than `as const` on purpose: a const tuple narrows the
 * element type to the literal hosts, which makes `indexableHosts.includes(someString)` a type
 * error in src/lib/indexing.ts.
 */
export const indexableHosts: readonly string[] = [site.domain, `www.${site.domain}`]

/**
 * R2 bucket names derived from the slug, so ops scripts never re-hardcode them.
 * Kept in sync with the bucket_name values in wrangler.jsonc.
 */
export const buckets = {
  production: site.slug,
  staging: `${site.slug}-staging`,
} as const

/**
 * Hosts that serve ONLY the coming-soon page, with the rest of the in-progress site gated off
 * (see src/middleware.ts). A link handed out at an event resolves to exactly one page.
 *
 * Deliberately NOT added to `indexableHosts`: a coming-soon host must stay out of the index or it
 * competes with the client's existing live site. Its absence from that list is what earns it
 * `X-Robots-Tag: noindex, nofollow` via the `headers()` rule in next.config.ts.
 *
 * Empty until a coming-soon host is set up.
 *
 * Typed `readonly string[]` rather than `as const` for the same reason as `indexableHosts`: a const
 * tuple narrows to the literal hosts and makes `.includes(someString)` a type error.
 */
export const comingSoonHosts: readonly string[] = []

/**
 * The Pages slug a coming-soon host serves at its root (src/middleware.ts rewrites `/` onto it).
 *
 * Lives here because two places have to agree on it, and they fail in opposite directions:
 * the middleware gate, and src/lib/sitemap.ts — which must EXCLUDE this page, or the holding
 * page is submitted to Google alongside the real home page once the domain goes live.
 */
export const comingSoonSlug = 'coming-soon'
