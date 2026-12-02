import Image from 'next/image'

import { resolveHref } from '@/components/CMSLink'
import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ExploreJourneys({ sectionId, ...block }: BlockProps<'exploreJourneys'>) {
  const { heading, description, cta } = block
  const href = cta?.label ? resolveHref(cta) : null

  return (
    <Section autoId={sectionId} className={cn('explore-journey-section')} styling={block}>
      <Image
        src="/assets/backgrounds/explore-journeys-bg.webp"
        alt="Hand lighting a match beside a candle in a dim, atmospheric room"
        fill
        className={cn('explore-journey-bg')}
        unoptimized
      />
      <div className={cn('explore-journey-overlay')} />
      <Image
        src="/assets/backgrounds/map.webp"
        alt=""
        aria-hidden="true"
        width={1400}
        height={500}
        className={cn('explore-journey-map')}
        unoptimized
      />

      <Container variant="md" className={cn('explore-journey-container')}>
        <Stack
          direction="row"
          gap={49}
          mobileGap={36}
          className={cn('explore-journey-row', 'max-992:px-24 max-1024:flex-col')}
        >
          <div className={cn('explore-journey-postcard')}>
            <Image
              src="/assets/backgrounds/horizontal-img-bg.webp"
              alt=""
              aria-hidden="true"
              fill
              className={cn('explore-journey-postcard-bg')}
              unoptimized
            />
            <Image
              src="/assets/backgrounds/horizontal-img.webp"
              alt="Traditional Bhutanese painting of a white elephant among flowering hills"
              width={272}
              height={390}
              className={cn('explore-journey-postcard-image')}
              unoptimized
            />
            <Image
              src="/assets/decorative/ticket-img-1.webp"
              alt="Vintage postage stamp illustration"
              width={132}
              height={89}
              className={cn('explore-journey-postcard-stamp')}
              unoptimized
            />
          </div>
          <Stack gap={32} mobileGap={16} className={cn('explore-journey-text')}>
            <Heading level={2} color="white" className="uppercase">
              {heading}
            </Heading>
            {description && <Prose color="white">{description}</Prose>}
            {href && (
              <Button
                aria-label={cta.label}
                as="a"
                variant="link"
                color="white"
                className="mt-11"
                {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                href={href}
              >
                {cta.label}
              </Button>
            )}
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
