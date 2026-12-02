'use client'

import { usePathname } from 'next/navigation'

import { Footer } from '@/components/Footer'
import { stripTrailingSlash } from '@/lib/trailingSlash'
import type { SiteConfig, SiteFooter as SiteFooterData } from '@/payload-types'

const HIDDEN_FOOTER_PATHS = ['/thank-you', '/enquire']

export function ConditionalFooter(props: {
  siteConfig: SiteConfig
  siteFooter: SiteFooterData
}) {
  const pathname = stripTrailingSlash(usePathname())

  if (HIDDEN_FOOTER_PATHS.includes(pathname)) {
    return null
  }

  return <Footer {...props} />
}
