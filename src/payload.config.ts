import fs from 'fs'
import path from 'path'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { CloudflareContext, getCloudflareContext } from '@opennextjs/cloudflare'
import { GetPlatformProxyOptions } from 'wrangler'
import { r2Storage } from '@payloadcms/storage-r2'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { resendAdapter } from '@payloadcms/email-resend'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Stays } from './collections/Stays'
import { Enquiries } from './collections/Enquiries'
import { Dining } from './collections/Dining'
import { Wellness } from './collections/Wellness'
import { Experiences } from './collections/Experiences'
import { Events } from './collections/Events'
import { Journeys } from './collections/Journeys'
import { Offers } from './collections/Offers'
import { Journal } from './collections/Journal'
import { OurStory } from './collections/OurStory'
import { MediaCategories } from './collections/MediaCategories'
import { SiteConfig } from './globals/SiteConfig'
import { SiteHeader } from './globals/SiteHeader'
import { SiteFooter } from './globals/SiteFooter'
import { EnquirePageSettings } from './globals/EnquirePageSettings'
import { site } from './config/site.config'
import { contentPath } from './lib/contentRoutes'
import { getCSRFOrigins, getServerURL } from './lib/serverUrl'
import { redirects } from './plugins/redirects'
import { formBuilder } from './plugins/formBuilder'
import { importExport } from './plugins/importExport'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const realpath = (value: string) => (fs.existsSync(value) ? fs.realpathSync(value) : undefined)

const isCLI = process.argv.some((value) => realpath(value).endsWith(path.join('payload', 'bin.js')))
// NODE_ENV distinguishes deployed (production) from local (next dev). It drives the logger and
// remoteBindings below and must stay as-is. To distinguish staging from production at runtime,
// use APP_ENV from './lib/env' (set per environment as a Wrangler var).
const isProduction = process.env.NODE_ENV === 'production'
// `next build` collects page data in ~CPU-count parallel worker processes, each of which spins up
// its own Miniflare. If they share the persisted local state dir (.wrangler/state) they contend on
// its SQLite WAL and the build dies intermittently with `... database is locked: SQLITE_BUSY_RECOVERY`
// ("SENTRY_DO"/"NOSENTRY" in that error is a workerd-internal log tag, not the Sentry SDK). During
// the build we use the wrangler proxy with persistence OFF (in-memory, isolated per worker); remote
// bindings (D1 via wrangler.jsonc `remote: true`) are unaffected. Detected via Next's build phase so
// dev / CLI / tests / deployed runtime keep their persisted local database.
// TODO: revisit if a future @opennextjs/cloudflare / wrangler isolates build-worker Miniflare state
// upstream — at which point this `persist: false` workaround may no longer be needed.
const isNextBuild = process.env.NEXT_PHASE === 'phase-production-build'

// `JSON.stringify` of an Error yields `{}` because `message`/`stack` are non-enumerable, so a
// thrown error logged via `logger.error({ err })` would otherwise reach Cloudflare logs as an
// empty object — hiding the actual failure. This replacer expands any Error (top-level or nested,
// e.g. the `err` field Payload's route handler logs) into its name/message/stack plus any
// enumerable own props (Payload's APIError carries `status`/`data`).
const errorReplacer = (_key: string, value: unknown): unknown => {
  if (value instanceof Error) {
    const out: Record<string, unknown> = {
      name: value.name,
      message: value.message,
      stack: value.stack,
    }
    for (const key of Object.keys(value)) {
      out[key] = (value as unknown as Record<string, unknown>)[key]
    }
    return out
  }
  return value
}

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else if (objOrMsg instanceof Error) {
      fn(JSON.stringify({ level, err: objOrMsg, msg: msg ?? objOrMsg.message }, errorReplacer))
    } else {
      fn(
        JSON.stringify(
          { level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg },
          errorReplacer,
        ),
      )
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- use PayloadLogger type when it's exported
} as any

const cloudflare =
  isCLI || !isProduction || isNextBuild
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    // Live preview backs the in-house staging review: editors see draft changes
    // rendered by the front-end in real time. The front-end must mount
    // <RefreshRouteOnSave /> (see src/components/LivePreviewListener.tsx).
    livePreview: {
      url: ({ data }) => `${getServerURL()}/${(data?.slug as string) ?? ''}`,
      collections: ['pages'],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // Stays must be first: its admin.group ('Content') needs to be the first custom nav
  // group encountered so it renders before the Collection/Global groups below. Experiences
  // shares that group, so it's kept alongside Stays.
  collections: [
    Stays,
    Dining,
    Wellness,
    Experiences,
    Events,
    Journeys,
    Offers,
    Journal,
    OurStory,
    Enquiries,
    Users,
    Media,
    MediaCategories,
    Pages,
  ],
  globals: [SiteConfig, SiteHeader, SiteFooter, EnquirePageSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL: getServerURL(),
  // Origins allowed to send the admin auth cookie on mutations. Without the real
  // deployed origin here, Payload's CSRF check strips the cookie on every POST
  // (server actions/mutations run unauthenticated → "Unauthorized"). Derived from
  // APP_ENV + site.domain so it is correct at Worker runtime. See src/lib/serverUrl.ts.
  csrf: getCSRFOrigins(),
  // System mail (password resets) + Form Builder notifications route through Resend.
  // Gated so local dev works without a key (emails are simply not sent).
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        defaultFromAddress: process.env.DEFAULT_FROM_EMAIL || site.email.defaultFrom,
        defaultFromName: site.brandName,
        apiKey: process.env.RESEND_API_KEY,
      })
    : undefined,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  // `push: false` — this project is migration-driven (see README "Schema changes"):
  // schema lives in committed migrations and CI gates drift. Payload's dev schema
  // push (drizzle) otherwise runs on connect outside production and collides with an
  // already-migrated DB (e.g. "index ... already exists" in tests / after migrate),
  // so it is disabled everywhere. Change a field → `pnpm migrate:create` + migrate.
  db: sqliteD1Adapter({ binding: cloudflare.env.D1, push: false }),
  logger: isProduction ? cloudflareLogger : undefined,
  plugins: [
    seoPlugin({
      collections: [
        'pages',
        'stays',
        'dining',
        'wellness',
        'experiences',
        'events',
        'journeys',
        'offers',
        'journal',
        'our-story',
        'enquiries',
      ],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) => [doc?.title, site.brandName].filter(Boolean).join(' — '),
      generateURL: ({ doc, collectionConfig }) =>
        `${getServerURL()}${contentPath(collectionConfig?.slug, doc?.slug ?? '')}`,
    }),
    redirects,
    formBuilder,
    // Bulk CSV/JSON import + export in the admin, scoped to redirects (e.g. a one-time
    // migration load). See src/plugins/importExport.ts for the full rationale.
    importExport,
    // r2Storage MUST be registered after any plugin that adds upload collections.
    // It sets `disableLocalStorage: true` and attaches the R2 adapter by mapping over the
    // collections that exist *when it runs* — so the `imports`/`exports` upload collections
    // added by importExportPlugin above must already be present. Registered earlier, those
    // collections fall back to local-disk writes, which call `fs.mkdir` — unimplemented in
    // workerd (`[unenv] fs.mkdir is not implemented yet!`), so bulk import 500s on deploy
    // while working under `next dev` (real Node). Media works either way (base collection).
    r2Storage({
      bucket: cloudflare.env.R2,
      // `imports`/`exports` are upload collections added by the import-export plugin.
      // Workers has no local disk, so their files must be stored in R2 like media.
      collections: { media: true, imports: true, exports: true },
    }),
  ],
})

// Adapted from https://github.com/opennextjs/opennextjs-cloudflare/blob/d00b3a13e42e65aad76fba41774815726422cc39/packages/cloudflare/src/api/cloudflare-context.ts#L328C36-L328C46
//
// Cache the platform proxy on globalThis for the lifetime of the process. `next dev`
// re-evaluates this config on every recompile; without this cache each evaluation would
// call getPlatformProxy again and spawn a NEW Miniflare `workerd`. The leaked workerd
// accumulate and keep the local D1 sqlite open, which then clobbers a `db:pull` import
// (the DB ends up schema-only → "create first user"). One proxy ⇒ one workerd, which is
// correct for local dev and build. This mirrors @opennextjs/cloudflare's own globalThis
// cache for getCloudflareContext (it likewise never disposes — the proxy lives for the
// process). We keep the custom wrangler proxy (rather than getCloudflareContext) because
// it also serves the CLI, tests and remote-binding deploys; see the `cloudflare` const above.
// `Symbol.for` is looked up inside the function (not a module const) so it is safe to call
// from the top-level `await` above without a temporal-dead-zone error.
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  const platformProxySymbol = Symbol.for(`__${site.slug}_platform_proxy__`)
  const globalCache = globalThis as typeof globalThis & {
    [platformProxySymbol]?: Promise<CloudflareContext>
  }
  if (!globalCache[platformProxySymbol]) {
    globalCache[platformProxySymbol] = import(
      /* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`
    )
      .then(({ getPlatformProxy }) =>
        getPlatformProxy({
          environment: process.env.CLOUDFLARE_ENV,
          remoteBindings: isProduction,
          // Isolate each parallel build worker's local state so they don't contend on a shared
          // on-disk SQLite WAL (SQLITE_BUSY_RECOVERY). Build only — see isNextBuild above.
          ...(isNextBuild ? { persist: false } : {}),
        } satisfies GetPlatformProxyOptions),
      )
      // Never cache a failed attempt — clear the slot so the next call can retry.
      .catch((error) => {
        delete globalCache[platformProxySymbol]
        throw error
      })
  }
  return globalCache[platformProxySymbol]!
}
