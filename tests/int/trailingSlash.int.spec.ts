import { describe, it, expect } from 'vitest'

import { contentPath } from '@/lib/contentRoutes'
import { needsTrailingSlash, stripTrailingSlash, withTrailingSlash } from '@/lib/trailingSlash'

/**
 * Guards the trailing-slash URL policy (src/lib/trailingSlash.ts). The middleware redirect, the
 * sitemap and every rendered internal href rely on these helpers agreeing on which paths get `/`.
 */
describe('trailing-slash policy', () => {
  it('slashes document paths only', () => {
    expect(needsTrailingSlash('/stay')).toBe(true)
    expect(needsTrailingSlash('/stay/lodge')).toBe(true)
    expect(needsTrailingSlash('/')).toBe(false)
    expect(needsTrailingSlash('/stay/')).toBe(false)
    expect(needsTrailingSlash('/robots.txt')).toBe(false)
    expect(needsTrailingSlash('/sitemap.xml')).toBe(false)
    expect(needsTrailingSlash('/assets/icons/icon.svg')).toBe(false)
  })

  it('adds the slash to internal hrefs, keeping query and hash', () => {
    expect(withTrailingSlash('/stay')).toBe('/stay/')
    expect(withTrailingSlash('/stay/')).toBe('/stay/')
    expect(withTrailingSlash('/stay?utm_source=x')).toBe('/stay/?utm_source=x')
    expect(withTrailingSlash('/stay#rooms')).toBe('/stay/#rooms')
    expect(withTrailingSlash('/')).toBe('/')
  })

  it('leaves external, hash, mailto, protocol-relative and file hrefs alone', () => {
    for (const href of [
      'https://example.com/page',
      '#',
      '#section',
      'mailto:hello@example.com',
      'tel:+123',
      '//cdn.example.com/x',
      '/api/media/file/hero.jpg',
    ]) {
      expect(withTrailingSlash(href)).toBe(href)
    }
  })

  it('strips slashes for pathname comparisons', () => {
    expect(stripTrailingSlash('/stay/')).toBe('/stay')
    expect(stripTrailingSlash('/stay')).toBe('/stay')
    expect(stripTrailingSlash('/')).toBe('/')
  })

  it('builds document paths with the slash', () => {
    expect(contentPath('stays', 'lodge')).toBe('/stay/lodge/')
    expect(contentPath('pages', 'about')).toBe('/about/')
    expect(contentPath('pages', 'home')).toBe('/')
  })
})

describe('redirect destinations', () => {
  it('slashes relative and own-host destinations only', async () => {
    const { slashDestination } = await import('@/lib/redirects')
    expect(slashDestination('/journal')).toBe('/journal/')
    expect(slashDestination('/')).toBe('/')
    expect(slashDestination('https://www.acmeheritage.com/stay/junior-suite')).toBe(
      'https://www.acmeheritage.com/stay/junior-suite/',
    )
    expect(slashDestination('https://www.acmeheritage.com/enquire?x=1')).toBe(
      'https://www.acmeheritage.com/enquire/?x=1',
    )
    expect(slashDestination('https://example.com/page')).toBe('https://example.com/page')
  })
})
