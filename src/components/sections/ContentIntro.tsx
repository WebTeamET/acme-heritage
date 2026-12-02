import { CMSButton, CMSLink } from '@/components/CMSLink'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

export function ContentIntro({ sectionId, ...block }: BlockProps<'contentIntro'>) {
  const altCtaLabel = block.altCta?.label

  return (
    <Section autoId={sectionId} styling={block} className="general-padding">
      <Container>
        <Stack
          gap={26}
          mobileGap={18}
          className="mx-auto max-w-500 items-center justify-center text-center"
        >
          {block.eyebrow && (
            <div className={cn('pre-heading', 'justify-center', 'content-intro-eyebrow')}>
              <span>{block.eyebrow}</span>
            </div>
          )}
          <Heading level={1} size={2} className="mb-6">
            {block.heading}
          </Heading>
          {block.description && <Prose color="brand-light">{block.description}</Prose>}
          {block.showCta && (
            <Stack direction="row" gap={24} mobileGap={16} align="center" justify="center">
              <CMSButton data={block.cta} color="brand" />
              {/* Optional pairing, e.g. "Plan your stay" beside "Book Now". Rendered as a text
                  link (CMSLink) rather than a button, per the design. */}
              {block.altCta && altCtaLabel && (
                <CMSLink
                  className="content-intro-alt-cta"
                  link={{ ...block.altCta, label: altCtaLabel }}
                />
              )}
            </Stack>
          )}
        </Stack>
      </Container>
    </Section>
  )
}
