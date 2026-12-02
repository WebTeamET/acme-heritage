import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { site } from '@/config/site.config'
import { hasUnresolvedWorkersSubdomain, resolveServerURL } from '@/lib/serverUrl'
import { relativeUploadURLs, toRelativeURL } from '@/lib/uploads'

/**
 * Guards the two halves of the fix for media 404ing on `*.workers.dev`:
 *
 *   1. `resolveServerURL` must NOT assume the custom domain is live. The site serves on the Worker
 *      URL until the `routes` blocks in wrangler.jsonc are uncommented, which is most of a build.
 *   2. Upload URLs must be root-relative, so they are correct on every host — including per-version
 *      preview URLs, whose hostname nothing can know in advance.
 */

// Stand-ins for a patched clone; the pristine boilerplate still carries the placeholders.
const clone = { slug: 'acme-lodge', workersSubdomain: 'myaccount', domain: 'acme-lodge.com' }
const live = { production: 'https://www.acme-lodge.com', staging: 'https://staging.acme-lodge.com' }

describe('resolveServerURL', () => {
  it('serves on the Worker URL while the custom domain is not set up', () => {
    expect(resolveServerURL({ appEnv: 'production', ...clone })).toBe(
      'https://acme-lodge.myaccount.workers.dev',
    )
    expect(resolveServerURL({ appEnv: 'staging', ...clone })).toBe(
      'https://acme-lodge-staging.myaccount.workers.dev',
    )
  })

  it('switches to the custom domain once its routes are enabled', () => {
    expect(resolveServerURL({ appEnv: 'production', customOrigins: live, ...clone })).toBe(
      'https://www.acme-lodge.com',
    )
    expect(resolveServerURL({ appEnv: 'staging', customOrigins: live, ...clone })).toBe(
      'https://staging.acme-lodge.com',
    )
  })

  it('switches each environment independently', () => {
    // Production goes live first in the normal launch sequence; staging must not follow it.
    const productionOnly = { production: live.production }
    expect(resolveServerURL({ appEnv: 'production', customOrigins: productionOnly, ...clone })).toBe(
      'https://www.acme-lodge.com',
    )
    expect(resolveServerURL({ appEnv: 'staging', customOrigins: productionOnly, ...clone })).toBe(
      'https://acme-lodge-staging.myaccount.workers.dev',
    )
  })

  it('lets NEXT_PUBLIC_SERVER_URL override everything', () => {
    const override = 'https://preview.example.com'
    expect(resolveServerURL({ appEnv: 'production', override, customOrigins: live, ...clone })).toBe(override)
    expect(resolveServerURL({ appEnv: 'local', override, ...clone })).toBe(override)
  })

  it('uses localhost locally regardless of what is configured', () => {
    expect(resolveServerURL({ appEnv: 'local', customOrigins: live, ...clone })).toBe('http://localhost:3000')
  })

  it('falls back to the domain derivation when workersSubdomain is unpatched', () => {
    // The pre-existing behaviour, kept so an un-set-up clone degrades rather than breaking in a new
    // way. next.config.ts warns at build time when this branch is reachable.
    const unpatched = { ...clone, workersSubdomain: 'WORKERS_SUBDOMAIN' }
    expect(resolveServerURL({ appEnv: 'production', ...unpatched })).toBe('https://www.acme-lodge.com')
    expect(resolveServerURL({ appEnv: 'staging', ...unpatched })).toBe('https://staging.acme-lodge.com')
  })

  it('defaults to this clone’s own site.config values', () => {
    // Which branch applies depends on whether this clone has been set up, so assert against the
    // one that is live: a patched workersSubdomain gives the Worker origin, an unpatched one the
    // domain fallback. Asserting site.domain unconditionally only holds on a pristine boilerplate
    // and fails on every clone that has actually run setup.
    expect(resolveServerURL({ appEnv: 'production' })).toContain(
      hasUnresolvedWorkersSubdomain() ? site.domain : site.workersSubdomain,
    )
  })
})

describe('toRelativeURL', () => {
  it('strips the origin from an absolute URL', () => {
    expect(toRelativeURL('https://staging.acme-lodge.com/api/media/file/hero.jpg')).toBe(
      '/api/media/file/hero.jpg',
    )
    expect(toRelativeURL('https://acme-lodge-staging.myaccount.workers.dev/api/media/file/hero.jpg')).toBe(
      '/api/media/file/hero.jpg',
    )
  })

  it('preserves the query string', () => {
    expect(toRelativeURL('https://example.com/api/media/file/a.jpg?v=2')).toBe('/api/media/file/a.jpg?v=2')
  })

  it('is idempotent and leaves relative values alone', () => {
    expect(toRelativeURL('/api/media/file/hero.jpg')).toBe('/api/media/file/hero.jpg')
    expect(toRelativeURL(toRelativeURL('https://example.com/api/media/file/hero.jpg'))).toBe(
      '/api/media/file/hero.jpg',
    )
  })

  it('passes through non-strings and empty values untouched', () => {
    expect(toRelativeURL(null)).toBeNull()
    expect(toRelativeURL(undefined)).toBeUndefined()
    expect(toRelativeURL('')).toBe('')
  })
})

describe('relativeUploadURLs', () => {
  // The hook only reads `doc`; the rest of the Payload hook argument is irrelevant here.
  const run = (doc: Record<string, unknown>) =>
    relativeUploadURLs({ doc } as unknown as Parameters<typeof relativeUploadURLs>[0]) as Record<
      string,
      unknown
    >

  it('rewrites url, thumbnailURL and every size', () => {
    const result = run({
      url: 'https://staging.acme-lodge.com/api/media/file/hero.jpg',
      thumbnailURL: 'https://staging.acme-lodge.com/api/media/file/hero-thumb.jpg',
      sizes: { card: { url: 'https://staging.acme-lodge.com/api/media/file/hero-card.jpg' } },
    })

    expect(result.url).toBe('/api/media/file/hero.jpg')
    expect(result.thumbnailURL).toBe('/api/media/file/hero-thumb.jpg')
    expect((result.sizes as { card: { url: string } }).card.url).toBe('/api/media/file/hero-card.jpg')
  })

  it('tolerates the shapes Payload actually emits on this stack', () => {
    // No imageSizes and no string adminThumbnail, so `sizes` is empty and `thumbnailURL` is null.
    const result = run({ url: '/api/media/file/hero.jpg', thumbnailURL: null, sizes: {} })
    expect(result.url).toBe('/api/media/file/hero.jpg')
    expect(result.thumbnailURL).toBeNull()
  })
})

/**
 * The unit tests above prove the hook; these prove it is actually reached. Payload absolutises
 * upload URLs in a field hook that runs BEFORE collection hooks, and relationship population is a
 * separate code path again — so "the hook is correct" and "media is relative wherever it appears"
 * are different claims. Depth population is exercised through the SEO plugin's `meta.image`, which
 * is a media upload relationship on pages.
 */
describe('media URLs through the Local API', () => {
  let payload: Payload
  const created: Array<{ collection: 'media' | 'pages'; id: string | number }> = []

  // A 1×1 PNG — the smallest thing the upload pipeline will accept.
  const pngBytes = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64',
  )

  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const { collection, id } of created.reverse()) {
      await payload.delete({ collection, id, overrideAccess: true })
    }
  })

  it('returns a root-relative url on a directly-read media document', async () => {
    const media = await payload.create({
      collection: 'media',
      data: { alt: 'Relative URL fixture' },
      file: { data: pngBytes, mimetype: 'image/png', name: 'relative-url-fixture.png', size: pngBytes.length },
      overrideAccess: true,
    })
    created.push({ collection: 'media', id: media.id })

    expect(media.url).toMatch(/^\/api\/media\/file\//)

    const read = await payload.findByID({ collection: 'media', id: media.id, overrideAccess: true })
    expect(read.url).toMatch(/^\/api\/media\/file\//)
    expect(read.url).not.toMatch(/^https?:\/\//)
  })

  it('returns a root-relative url on media populated inside another document', async () => {
    const media = await payload.create({
      collection: 'media',
      data: { alt: 'Populated fixture' },
      file: { data: pngBytes, mimetype: 'image/png', name: 'populated-fixture.png', size: pngBytes.length },
      overrideAccess: true,
    })
    created.push({ collection: 'media', id: media.id })

    const page = await payload.create({
      collection: 'pages',
      data: {
        title: 'Relative media fixture',
        slug: `relative-media-fixture-${Date.now()}`,
        // `style` is required on this clone's Pages collection (src/collections/Pages.ts).
        style: 'primary' as const,
        meta: { image: media.id },
      },
      overrideAccess: true,
    })
    created.push({ collection: 'pages', id: page.id })

    const read = await payload.findByID({ collection: 'pages', id: page.id, depth: 2, overrideAccess: true })
    const populated = (read as { meta?: { image?: { url?: string } } }).meta?.image

    expect(populated?.url).toMatch(/^\/api\/media\/file\//)
    expect(populated?.url).not.toMatch(/^https?:\/\//)
  })
})
