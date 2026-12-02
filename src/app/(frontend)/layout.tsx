import type { Metadata } from 'next'
import React from 'react'
import Script from 'next/script'
import { Poppins, Nothing_You_Could_Do } from 'next/font/google'
import localFont from 'next/font/local'

import { site } from '@/config/site.config'
import { getServerURL } from '@/lib/serverUrl'
import { Header } from '@/components/Header'
import { ConditionalFooter } from '@/components/ConditionalFooter'
import { SmoothScroll } from '@/components/SmoothScroll'
import { UtmCapture } from '@/components/UtmCapture'
import { getSiteConfig, getSiteFooter, getSiteHeader } from '@/lib/globals'
import { cn } from '@/lib/utils'
import './styles.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const nothingYouCouldDo = Nothing_You_Could_Do({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-nycd',
  display: 'swap',
})

const amarna = localFont({
  src: '../../fonts/Amarna-VariableFont_wght.woff2',
  variable: '--font-amarna',
  display: 'swap',
})

export const metadata: Metadata = {
  // Media URLs are root-relative by design (src/lib/uploads.ts) so images resolve on every host.
  // Open Graph and canonical tags, however, MUST be absolute. `metadataBase` lets Next absolutise
  // them itself, so page metadata can hand it a relative media URL and stay host-agnostic.
  metadataBase: new URL(getServerURL()),
  description: site.meta.description,
  title: site.meta.title,
  icons: {
    icon: '/assets/ui/favicon-image.png',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  const [siteHeader, siteFooter, siteConfig] = await Promise.all([
    getSiteHeader(),
    getSiteFooter(),
    getSiteConfig(),
  ])

  return (
    <html className={cn(poppins.variable, nothingYouCouldDo.variable, amarna.variable)} lang="en">
      <body className={cn('font-body', 'text-ink', 'bg-white')} suppressHydrationWarning>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <UtmCapture />
        <SmoothScroll>
          <Header siteConfig={siteConfig} siteHeader={siteHeader} />
          <main>{children}</main>
          <ConditionalFooter siteConfig={siteConfig} siteFooter={siteFooter} />
        </SmoothScroll>
      </body>
    </html>
  )
}
