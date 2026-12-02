'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CMSButton, CMSLink } from '@/components/CMSLink'
import { resolveMedia } from '@/lib/media'
import { cn, renderWithLineBreaks } from '@/lib/utils'
import type { SiteConfig, SiteFooter as SiteFooterData } from '@/payload-types'
import { stripTrailingSlash } from '@/lib/trailingSlash'

interface NavLinkData {
  linkType?: ('url' | 'reference') | null
  url?: string | null
}

function isActiveLink(link: NavLinkData, pathname: string): boolean {
  if (link.linkType !== 'url' || !link.url) return false
  const url = stripTrailingSlash(link.url)
  return pathname === url || (url !== '/' && pathname.startsWith(`${url}/`))
}

interface SocialLink {
  id: string
  label: string
  href: string
  icon: string
}

function getSocialLinks(siteConfig: SiteConfig): SocialLink[] {
  return [
    {
      id: 'facebook',
      label: 'Facebook',
      href: siteConfig.facebook,
      icon: '/assets/icons/icon-social-1.svg',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: siteConfig.instagram,
      icon: '/assets/icons/icon-social-2.svg',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: siteConfig.linkedin,
      icon: '/assets/icons/icon-social-3.svg',
    },
  ].filter((social): social is SocialLink => Boolean(social.href))
}

function resolveCopyright(template: string | null | undefined): string | null {
  if (!template) return null
  return template.replace('{{year}}', String(new Date().getFullYear()))
}

interface FooterProps {
  siteFooter: SiteFooterData
  siteConfig: SiteConfig
}

export function Footer({ siteFooter, siteConfig }: FooterProps) {
  const pathname = stripTrailingSlash(usePathname())
  const socialLinks = getSocialLinks(siteConfig)
  const featurePhoto = resolveMedia(siteFooter.image)
  const copyright = resolveCopyright(siteFooter.copyright)

  return (
    <footer className="site-footer">
      <Image
        alt=""
        aria-hidden="true"
        className="site-footer-bg"
        fill
        sizes="100vw"
        src="/assets/ui/mega-menu-bg.jpg"
        unoptimized
      />

      <div className="992:px-64 relative w-full px-24">
        <div className="site-footer-columns">
          <div className="site-footer-nav-columns 1023:justify-self-start max-1023:mt-3 max-1023:mb-12">
            <div className="site-footer-nav-secondary">
              <nav aria-label="About">
                <ul className="site-footer-nav-group">
                  {(siteFooter.secondaryLinks ?? []).map((link) => (
                    <li key={link.id}>
                      <CMSLink
                        className={cn(
                          'site-footer-nav-link-small nav-link-underline',
                          isActiveLink(link, pathname) && 'site-footer-nav-link-active',
                        )}
                        link={link}
                      />
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Plan your stay">
                <ul className="site-footer-nav-group">
                  {(siteFooter.tertiaryLinks ?? []).map((link) => (
                    <li key={link.id}>
                      <CMSLink
                        className={cn(
                          'site-footer-nav-link-small nav-link-underline',
                          isActiveLink(link, pathname) && 'site-footer-nav-link-active',
                        )}
                        link={link}
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <nav aria-label="Explore">
              <ul className="site-footer-nav-primary">
                {(siteFooter.primaryLinks ?? []).map((link) => (
                  <li key={link.id}>
                    <CMSLink
                      className={cn(
                        'site-footer-nav-link nav-link-underline',
                        isActiveLink(link, pathname) && 'site-footer-nav-link-active',
                      )}
                      link={link}
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <figure className="site-footer-feature 1023:justify-self-center">
            {siteFooter.tagline && (
              <div className="relative">
                <div
                  className="site-footer-feature-caption"
                  style={{ filter: 'url(#footerTextTexture)' }}
                >
                  {renderWithLineBreaks(siteFooter.tagline)}
                </div>
              </div>
            )}

            <div className="site-footer-feature-frame">
              <Image
                alt=""
                aria-hidden="true"
                className="site-footer-feature-frame-bg"
                fill
                sizes="306px"
                src="/assets/ui/mega-menu-polaroid-frame.png"
                unoptimized
              />
              {featurePhoto?.url && (
                <Image
                  alt={featurePhoto.alt}
                  className="site-footer-feature-photo"
                  height={195}
                  src={featurePhoto.url}
                  width={239}
                  unoptimized
                />
              )}
            </div>

            <CMSButton
              className="site-footer-cta"
              color="white"
              data={{ ...siteFooter.cta, style: 'outline' }}
            />

            {siteFooter.enquiryLink?.label && (
              <p className="site-footer-enquiry">
                {siteFooter.enquiryPrefixText}{' '}
                <CMSLink className="site-footer-enquiry-link" link={siteFooter.enquiryLink} />{' '}
                {siteFooter.enquirySuffixText}
              </p>
            )}

            <svg height="0" style={{ position: 'absolute' }} width="0">
              <filter height="160%" id="footerTextTexture" width="160%" x="-30%" y="-30%">
                <feTurbulence
                  baseFrequency="1.4"
                  numOctaves="2"
                  result="noise"
                  seed="4"
                  type="fractalNoise"
                />
                <feGaussianBlur in="noise" result="softNoise" stdDeviation="0.5" />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="softNoise"
                  scale="1.2"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </svg>
          </figure>

          <div className="site-footer-contact 1023:justify-self-end">
            {siteFooter.contactLink?.label && (
              <CMSLink
                className="site-footer-contact-heading nav-link-underline max-1023:mb-24"
                link={siteFooter.contactLink}
              />
            )}

            {socialLinks.length > 0 && (
              <ul className="site-footer-social">
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <Link
                      aria-label={social.label}
                      className="site-footer-social-link"
                      href={social.href}
                      role="link"
                      target="_blank"
                    >
                      <Image
                        alt=""
                        aria-hidden="true"
                        height={15}
                        src={social.icon}
                        unoptimized
                        width={15}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {siteConfig.email && (
              <Link
                aria-label={`Email ${siteConfig.email}`}
                className="site-footer-contact-link"
                href={`mailto:${siteConfig.email}`}
                role="link"
              >
                {siteConfig.email}
              </Link>
            )}

            {siteConfig.phone && (
              <Link
                aria-label={`Call ${siteConfig.phone}`}
                className="site-footer-contact-link site-footer-contact-link-plain"
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                role="link"
              >
                {siteConfig.phone}
              </Link>
            )}

            {(siteFooter.legalLinks ?? []).length > 0 && (
              <div className="site-footer-legal max-1023:mt-7">
                {(siteFooter.legalLinks ?? []).map((link) => (
                  <CMSLink key={link.id} className="site-footer-legal-link" link={link} />
                ))}
              </div>
            )}

            {copyright && <p className="site-footer-legal-link">{copyright}</p>}
          </div>
        </div>
      </div>
    </footer>
  )
}
