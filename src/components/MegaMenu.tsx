'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CMSLink } from '@/components/CMSLink'
import { resolveMedia } from '@/lib/media'
import { cn, renderWithLineBreaks } from '@/lib/utils'
import type { SiteConfig, SiteHeader as SiteHeaderData } from '@/payload-types'
import { stripTrailingSlash } from '@/lib/trailingSlash'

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

/** Active when `pathname` equals `url`, or is a subpage of it (e.g. `/experiences/foo` under `/experiences`). */
function isActivePath(pathname: string, rawUrl: string): boolean {
  const url = stripTrailingSlash(rawUrl)
  if (url === '/') return pathname === '/'
  return pathname === url || pathname.startsWith(`${url}/`)
}

interface MegaMenuProps {
  id: string
  isOpen: boolean
  onClose: () => void
  siteHeader: SiteHeaderData
  siteConfig: SiteConfig
}

export function MegaMenu({ id, isOpen, onClose, siteHeader, siteConfig }: MegaMenuProps) {
  const pathname = stripTrailingSlash(usePathname())
  const socialLinks = getSocialLinks(siteConfig)
  const featurePhoto = resolveMedia(siteHeader.image)

  return (
    <div aria-hidden={!isOpen} className={cn('mega-menu', !isOpen && 'mega-menu-closed')} id={id}>
      <Image
        alt=""
        aria-hidden="true"
        className="mega-menu-bg"
        fill
        sizes="100vw"
        src="/assets/ui/mega-menu-bg.jpg"
        unoptimized
      />

      <div
        className="mega-menu-container"
        onClick={(event) => {
          const link = (event.target as HTMLElement).closest('a')
          if (
            link &&
            link.target !== '_blank' &&
            !link.classList.contains('mega-menu-contact-link')
          )
            onClose()
        }}
      >
        <div className="992:px-64 w-full px-24">
          <div className="mega-menu-columns">
            <div className="mega-menu-nav-columns 992:justify-self-start">
              <nav aria-label="Explore" className="mega-menu-nav-primary">
                {(siteHeader.primaryLinks ?? []).map((link) => {
                  const isActiveLink =
                    link.linkType === 'url' && !!link.url && isActivePath(pathname, link.url)

                  return (
                    <li key={link.id}>
                      <CMSLink
                        className={cn(
                          'mega-menu-nav-link nav-link-underline',
                          isActiveLink && 'mega-menu-nav-link-active',
                        )}
                        link={link}
                      />
                    </li>
                  )
                })}
              </nav>

              <div className="mega-menu-nav-secondary">
                <nav aria-label="About" className="mega-menu-nav-group">
                  {(siteHeader.secondaryLinks ?? []).map((link) => {
                    const isActiveLink =
                      link.linkType === 'url' && !!link.url && isActivePath(pathname, link.url)

                    return (
                      <li key={link.id}>
                        <CMSLink
                          className={cn(
                            'mega-menu-nav-link-small nav-link-underline',
                            isActiveLink && 'mega-menu-nav-link-small-active',
                          )}
                          link={link}
                        />
                      </li>
                    )
                  })}
                </nav>

                <nav aria-label="Plan your stay" className="mega-menu-nav-group">
                  {(siteHeader.tertiaryLinks ?? []).map((link) => {
                    const isActiveLink =
                      link.linkType === 'url' && !!link.url && isActivePath(pathname, link.url)

                    return (
                      <li key={link.id}>
                        <CMSLink
                          className={cn(
                            'mega-menu-nav-link-small nav-link-underline',
                            isActiveLink && 'mega-menu-nav-link-small-active',
                          )}
                          link={link}
                        />
                      </li>
                    )
                  })}
                </nav>
              </div>
            </div>

            <figure className="mega-menu-feature 992:justify-self-center">
              <div className="mega-menu-feature-frame">
                <Image
                  alt=""
                  aria-hidden="true"
                  className="mega-menu-feature-frame-bg"
                  fill
                  sizes="306px"
                  src="/assets/ui/mega-menu-polaroid-frame.png"
                  unoptimized
                />
                {featurePhoto?.url && (
                  <Image
                    alt={featurePhoto.alt}
                    className="mega-menu-feature-photo"
                    height={195}
                    src={featurePhoto.url}
                    width={239}
                    unoptimized
                  />
                )}
              </div>
              {siteHeader.tagline && (
                <div className="relative">
                  <div
                    className="mega-menu-feature-caption"
                    id="demoText"
                    style={{ filter: 'url(#textTexture)' }}
                  >
                    {renderWithLineBreaks(siteHeader.tagline)}
                  </div>
                </div>
              )}
              <svg height="0" style={{ position: 'absolute' }} width="0">
                <filter height="160%" id="textTexture" width="160%" x="-30%" y="-30%">
                  <feTurbulence
                    baseFrequency="1.4"
                    id="turb"
                    numOctaves="2"
                    result="noise"
                    seed="4"
                    type="fractalNoise"
                  />
                  <feGaussianBlur id="blur" in="noise" result="softNoise" stdDeviation="0.5" />
                  <feDisplacementMap
                    id="disp"
                    in="SourceGraphic"
                    in2="softNoise"
                    scale="1.2"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </svg>
            </figure>

            <div className="mega-menu-contact 992:justify-self-end">
              {siteHeader.contactLink?.label && (
                <CMSLink className="mega-menu-contact-heading" link={siteHeader.contactLink} />
              )}

              {socialLinks.length > 0 && (
                <ul className="mega-menu-social">
                  {socialLinks.map((social) => (
                    <li key={social.id}>
                      <Link
                        aria-label={social.label}
                        className="mega-menu-social-link"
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
                  className="mega-menu-contact-link"
                  href={`mailto:${siteConfig.email}`}
                  role="link"
                >
                  {siteConfig.email}
                </Link>
              )}

              {siteConfig.phone && (
                <Link
                  aria-label={`Call ${siteConfig.phone}`}
                  className="mega-menu-contact-link mega-menu-contact-link-plain"
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                  role="link"
                >
                  {siteConfig.phone}
                </Link>
              )}

              {(siteHeader.legalLinks ?? []).length > 0 && (
                <div className="mega-menu-legal">
                  {(siteHeader.legalLinks ?? []).map((link) => (
                    <CMSLink key={link.id} className="mega-menu-legal-link" link={link} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
