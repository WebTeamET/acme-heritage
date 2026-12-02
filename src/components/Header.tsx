'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'

import { CMSButton, CMSLink } from '@/components/CMSLink'
import { MegaMenu } from '@/components/MegaMenu'
import { resolveMedia } from '@/lib/media'
import { stripTrailingSlash } from '@/lib/trailingSlash'
import { cn } from '@/lib/utils'
import type { SiteConfig, SiteHeader as SiteHeaderData } from '@/payload-types'

interface HeaderProps {
  siteHeader: SiteHeaderData
  siteConfig: SiteConfig
}

const STICKY_SCROLL_THRESHOLD = 80

/**
 * Paths that render the header without navigation — logo and CTAs only. Mirrors
 * HIDDEN_FOOTER_PATHS in ConditionalFooter.tsx, which already drops the footer on the same pages.
 * Path-based here (unlike the coming-soon variant, which is driven by CSS) because these are real
 * routes: `usePathname()` identifies them reliably.
 */
const MINIMAL_HEADER_PATHS = ['/thank-you']

export function Header({ siteHeader, siteConfig }: HeaderProps) {
  const pathname = stripTrailingSlash(usePathname())
  const isHomePage = pathname === '/'
  const lenis = useLenis()
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const [isCompactFromScroll, setIsCompactFromScroll] = useState(false)
  const lastScrollYRef = useRef(0)

  useEffect(() => {
    let rafId: number | null = null

    function updateScrollState() {
      rafId = null
      const currentScrollY = window.scrollY

      if (currentScrollY <= STICKY_SCROLL_THRESHOLD) {
        setIsCompactFromScroll(false)
      } else if (currentScrollY < lastScrollYRef.current) {
        setIsCompactFromScroll(true)
      } else if (currentScrollY > lastScrollYRef.current) {
        setIsCompactFromScroll(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    function handleScroll() {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!isMegaMenuOpen) return

    document.body.style.overflow = 'hidden'
    lenis?.stop()
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [isMegaMenuOpen, lenis])

  const isMinimalHeader = MINIMAL_HEADER_PATHS.includes(pathname)
  const isCompactHeader = !isHomePage || isCompactFromScroll
  const bookButtonColor = !isCompactHeader || isMegaMenuOpen ? 'white' : 'brand'
  const logoVariant =
    !isCompactHeader && !isMegaMenuOpen ? 'full' : isMegaMenuOpen ? 'small-light' : 'small-dark'

  function toggleMegaMenu() {
    setIsMegaMenuOpen((currentlyOpen) => !currentlyOpen)
  }

  const menuToggleIcon = (
    <svg aria-hidden="true" height={13} viewBox="0 0 17 13" width={17}>
      <line
        className={cn(
          'site-header-menu-toggle-line',
          isMegaMenuOpen && 'site-header-menu-toggle-line-top-open',
        )}
        stroke="currentColor"
        x1="0"
        x2="17"
        y1="1"
        y2="1"
      />
      <line
        className={cn(
          'site-header-menu-toggle-line',
          isMegaMenuOpen && 'site-header-menu-toggle-line-middle-open',
        )}
        stroke="currentColor"
        x1="0"
        x2="17"
        y1="6.5"
        y2="6.5"
      />
      <line
        className={cn(
          'site-header-menu-toggle-line',
          isMegaMenuOpen && 'site-header-menu-toggle-line-bottom-open',
        )}
        stroke="currentColor"
        x1="0"
        x2="17"
        y1="12"
        y2="12"
      />
    </svg>
  )

  // `secondaryCta.label` is optional (see the comment in src/globals/SiteHeader.ts), so narrow it
  // once here — CMSButton's `data` requires a string label and the truthiness check alone does not
  // narrow through the object spread.
  const secondaryCta = siteHeader.secondaryCta
  const secondaryCtaLabel = secondaryCta?.label

  const logoFull = resolveMedia(siteConfig.logo)
  const logoMark = resolveMedia(siteConfig.logoMark)
  const logoMarkLight = resolveMedia(siteConfig.logoMarkLight)

  return (
    <header
      className={cn(
        'site-header',
        isCompactHeader ? 'site-header-compact py-10' : 'bg-transparent',
        isMegaMenuOpen && 'is-menu-open',
        isCompactFromScroll ? 'fixed' : 'absolute pt-30',
        'top-0 left-0 z-50 w-full',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'site-header-bg',
          isCompactFromScroll && 'is-visible',
        )}
      />

      <div className="1023:px-47 relative z-50 w-full max-w-full px-24">
        <div
          className={cn(
            '1023:gap-24 grid grid-cols-3 transition-all duration-300',
            isCompactHeader ? 'items-center' : 'items-start',
          )}
        >
          <div
            className={cn(
              '1023:max-w-431 1023:w-full justify-self-start',
              isCompactHeader ? '' : '1023:mt-16',
            )}
          >
            <nav
              aria-hidden={isMegaMenuOpen}
              aria-label="Primary"
              className={cn(
                '1023:flex 1199:gap-24 navigation-panel hidden items-center gap-16 transition-opacity duration-300',
                isMegaMenuOpen && 'pointer-events-none opacity-0',
                isMinimalHeader && 'hidden!',
              )}
            >
              {(siteHeader.navigationLinks ?? []).map((navLink) => {
                const navUrl = stripTrailingSlash(navLink.url ?? '')
                const isActiveLink =
                  navLink.linkType === 'url' &&
                  Boolean(navUrl) &&
                  (pathname === navUrl || (navUrl !== '/' && pathname.startsWith(`${navUrl}/`)))

                return (
                  <CMSLink
                    key={navLink.id}
                    ariaLabel={navLink.label}
                    className={cn(
                      'site-header-nav-link nav-link-underline',
                      isActiveLink && 'site-header-nav-link-active',
                    )}
                    link={navLink}
                  />
                )
              })}
            </nav>

            <button
              aria-controls="mega-menu"
              aria-expanded={isMegaMenuOpen}
              aria-label={isMegaMenuOpen ? 'Close menu' : 'Open menu'}
              className={cn(
                'site-header-menu-toggle 1023:hidden',
                isMinimalHeader && 'hidden!',
              )}
              onClick={toggleMegaMenu}
              type="button"
            >
              {menuToggleIcon}
            </button>
          </div>

          <Link aria-label="Home" className="justify-self-center" href="/" role="link">
            <span
              className={cn(
                'site-header-logo',
                logoVariant === 'full'
                  ? 'w-175 h-150 max-1366:w-100 max-1023:w-93 max-1023:h-80'
                  : 'w-93 h-52',
              )}
            >
              {logoFull?.url && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className={cn(
                    'site-header-logo-image site-header-logo-image-fade max-1366:w-100 max-1023:w-93 max-1023:h-80',
                    logoVariant === 'full' && 'is-visible',
                  )}
                  height={logoFull.height ?? 150}
                  priority
                  src={logoFull.url}
                  unoptimized
                  width={logoFull.width ?? 175}
                />
              )}
              {logoMark?.url && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className={cn(
                    'site-header-logo-image site-header-logo-image-fade',
                    logoVariant === 'small-dark' && 'is-visible',
                  )}
                  height={logoMark.height ?? 52}
                  priority
                  src={logoMark.url}
                  unoptimized
                  width={logoMark.width ?? 93}
                />
              )}
              {logoMarkLight?.url && (
                <Image
                  alt=""
                  aria-hidden="true"
                  className={cn(
                    'site-header-logo-image site-header-logo-image-fade',
                    logoVariant === 'small-light' && 'is-visible',
                  )}
                  height={logoMarkLight.height ?? 52}
                  priority
                  src={logoMarkLight.url}
                  unoptimized
                  width={logoMarkLight.width ?? 93}
                />
              )}
            </span>
          </Link>

          <div
            className={cn(
              '1023:justify-end 1023:max-w-390 1023:w-full flex items-center gap-16 justify-self-end',
              isCompactHeader ? '' : '1023:mt-8',
            )}
          >
            <CMSButton
              className="max-1023:hidden!"
              color={bookButtonColor}
              data={{
                ...siteHeader.cta,
                enableMobileStyling: false,
                style: 'outline',
                // toButtonProps derives outline color from `variant`, not the `color` prop —
                // force it in step with bookButtonColor so the scroll/menu-driven color actually
                // takes effect on the outlined (desktop) button too.
                variant: bookButtonColor === 'white' ? 'white' : 'filled',
              }}
            />

            {/* Coming-soon pairing from the design. Always in the DOM but hidden by default; the
                `body:has(.enquiry-form-section)` rules in component.css reveal it and hide the nav
                and menu toggle. Kept in CSS because this is a client component and, on a
                coming-soon host, `usePathname()` returns "/" — the host rewrite is internal, so the
                path cannot tell that page apart from the home page. */}
            {secondaryCta && secondaryCtaLabel && (
              <CMSButton
                className="site-header-secondary-cta max-1023:hidden!"
                color={bookButtonColor}
                data={{
                  ...secondaryCta,
                  label: secondaryCtaLabel,
                  enableMobileStyling: false,
                  style: 'text',
                }}
              />
            )}

            <button
              aria-controls="mega-menu"
              aria-expanded={isMegaMenuOpen}
              aria-label={isMegaMenuOpen ? 'Close menu' : 'Open menu'}
              className={cn('site-header-menu-toggle max-1023:hidden', isMinimalHeader && 'hidden!')}
              onClick={toggleMegaMenu}
              type="button"
            >
              {menuToggleIcon}
            </button>

            <CMSButton
              className="1023:hidden!"
              color={bookButtonColor}
              data={{ ...siteHeader.cta, enableMobileStyling: false, style: 'text' }}
            />
          </div>
        </div>
      </div>

      <MegaMenu
        id="mega-menu"
        isOpen={isMegaMenuOpen}
        onClose={() => setIsMegaMenuOpen(false)}
        siteConfig={siteConfig}
        siteHeader={siteHeader}
      />
    </header>
  )
}
