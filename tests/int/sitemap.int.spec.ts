import { getPayload, type Payload } from 'payload'
import { describe, it, beforeAll, afterAll, expect } from 'vitest'

import { comingSoonSlug } from '@/config/site.config'
import { isHomeSlug } from '@/lib/pages'
import { absoluteURL } from '@/lib/serverUrl'
import { buildSitemap } from '@/lib/sitemap'
import config from '@/payload.config'

/**
 * Guards src/lib/sitemap.ts against the four ways it fails silently:
 *  - a collection renamed out from under CONTENT_ROUTES (buildSitemap would throw)
 *  - the home page emitted as `/home` instead of `/`
 *  - the coming-soon holding page leaking in and competing with the real home page
 *  - a draft page being advertised
 *
 * Only its own two pages are seeded; the home-page assertion is derived from whatever the
 * database already holds, because the local D1 carries real content whose slugs (`home`,
 * `coming-soon`) are unique and so cannot be seeded again.
 */
describe('sitemap', () => {
  let payload: Payload
  let urls: string[]
  let hasPublishedHome: boolean
  const createdIds: number[] = []
  const draftSlug = 'sitemap-spec-draft'
  const publishedSlug = 'sitemap-spec-published'

  const seedPage = async (slug: string, status: 'draft' | 'published') => {
    const doc = await payload.create({
      collection: 'pages',
      data: { title: `Sitemap spec ${slug}`, slug, style: 'primary', _status: status },
    })
    createdIds.push(doc.id)
  }

  beforeAll(async () => {
    payload = await getPayload({ config: await config })

    await seedPage(publishedSlug, 'published')
    await seedPage(draftSlug, 'draft')

    const published = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      depth: 0,
      limit: 1000,
      pagination: false,
      select: { slug: true },
    })
    hasPublishedHome = published.docs.some((doc) => doc.slug && isHomeSlug(doc.slug))

    urls = (await buildSitemap()).map((entry) => entry.url)
  })

  afterAll(async () => {
    for (const id of createdIds) {
      await payload.delete({ collection: 'pages', id })
    }
  })

  it('maps the home page to the site root, never to /home', () => {
    expect(urls).not.toContain(absoluteURL('/home/'))
    if (hasPublishedHome) expect(urls).toContain(absoluteURL('/'))
  })

  it('excludes the coming-soon holding page', () => {
    expect(urls).not.toContain(absoluteURL(`/${comingSoonSlug}/`))
  })

  it('includes published pages and excludes drafts', () => {
    expect(urls).toContain(absoluteURL(`/${publishedSlug}/`))
    expect(urls).not.toContain(absoluteURL(`/${draftSlug}/`))
  })

  it('includes the static enquiry index', () => {
    expect(urls).toContain(absoluteURL('/enquire/'))
  })

  it('emits absolute, unique URLs', () => {
    expect(urls.length).toBeGreaterThan(0)
    for (const url of urls) expect(url).toMatch(/^https?:\/\//)
    expect(new Set(urls).size).toBe(urls.length)
  })
})
