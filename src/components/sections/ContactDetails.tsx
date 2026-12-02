import { Container, Heading, Prose, Stack } from '@/components/ui'
import { renderWithLineBreaks } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function ContactDetails({ sectionId, ...block }: BlockProps<'contactDetails'>) {
  const items = block.groups ?? []
  if (!items.length) return null

  return (
    <Section autoId={sectionId} className="contact-details-section general-padding" styling={block}>
      <Container className="md">
        <div className="contact-details-grid ">
          {items.map((group, index) => (
            <Stack
              direction="col"
              gap={32}
              mobileGap={24}
              align="start"
              key={group.id ?? index}
              className="contact-details-group"
            >
              <Heading level={3} uppercase={false} className="contact-details-group-heading">
                {group.heading}
              </Heading>

              <Stack gap={12} mobileGap={12} direction="col" align="start" className="contact-details-contact-info">
                <a
                  href={`mailto:${group.email}`}
                  aria-label={`Email ${group.heading}`}
                  className="contact-details-email"
                >
                  {group.email}
                </a>
                <a
                  href={`tel:${group.phone.replace(/[^+\d]/g, '')}`}
                  aria-label={`Call ${group.heading}`}
                  className="contact-details-phone"
                >
                  {group.phone}
                </a>
              </Stack>

              {group.address && group.address.length > 0 && (
                <address className="contact-details-address">
                  {group.address.map((entry, lineIndex) => (
                    <Prose color="brand" key={entry.id ?? lineIndex} className="contact-details-address-line">
                      {renderWithLineBreaks(entry.line)}
                    </Prose>
                  ))}
                </address>
              )}
            </Stack>
          ))}
        </div>
      </Container>
    </Section>
  )
}
