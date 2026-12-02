import Image from 'next/image'

import { Prose, Stack } from '@/components/ui'
import { getSiteConfig } from '@/lib/globals'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { SiteConfig } from '@/payload-types'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

type Partner = NonNullable<SiteConfig['partners']>[number]

function PartnerItem({ partner, ariaHidden = false }: { partner: Partner; ariaHidden?: boolean }) {
  const logo = resolveMedia(partner.logo)
  const logoMobile = resolveMedia(partner.logoMobile) ?? logo
  if (!logo) return null

  const isLarge = partner.logoSize === 'large'

  return (
    <div aria-hidden={ariaHidden || undefined} className="partners-logos-item">
      <Stack className="partners-logos-content" direction="col" gap={16} mobileGap={12}>
        <div className="partners-logos-logo-wrap">
          <Image
            alt={ariaHidden ? '' : logo.alt}
            className={cn('partners-logos-logo-image max-992:hidden', isLarge && 'partners-logos-logo-image-large')}
            height={50}
            src={logo.url ?? ''}
            unoptimized
            width={130}
          />
          {logoMobile && (
            <Image
              alt={ariaHidden ? '' : logoMobile.alt}
              className={cn('partners-logos-logo-image 992:hidden', isLarge && 'partners-logos-logo-image-large')}
              height={40}
              src={logoMobile.url ?? ''}
              unoptimized
              width={100}
            />
          )}
        </div>
        <Prose className="partners-logos-caption" color="ink">
          {partner.description ?? ''}
        </Prose>
      </Stack>
      <div aria-hidden="true" className="partners-logos-separator">
        <Image alt="" height={30} src="/assets/icons/partners-logos-separator.svg" unoptimized width={30} />
      </div>
    </div>
  )
}

export async function PartnersLogos({ sectionId, ...block }: BlockProps<'partners-logos'>) {
  const siteConfig = await getSiteConfig()
  const allPartners = siteConfig.partners ?? []

  const selectedIds = Array.isArray(block.selectedPartners)
    ? block.selectedPartners.filter((id): id is string => typeof id === 'string')
    : []

  const partners =
    block.displayMode === 'select' ? allPartners.filter((partner) => selectedIds.includes(partner.id ?? '')) : allPartners

  if (!partners.length) return null

  return (
    <Section autoId={sectionId} className={cn('partners-logos-section', 'general-padding')} styling={block}>
      <div className="partners-logos-viewport">
        <div
          className="partners-logos-track"
          style={{ '--partners-logos-duration': `${partners.length * 4}s` } as React.CSSProperties}
        >
          {partners.map((partner) => (
            <PartnerItem key={partner.id} partner={partner} />
          ))}
          {/* Duplicate set for seamless CSS marquee loop — screen readers skip */}
          {partners.map((partner) => (
            <PartnerItem ariaHidden key={`${partner.id}-dup`} partner={partner} />
          ))}
        </div>
      </div>
    </Section>
  )
}
