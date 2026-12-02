import Image from 'next/image'

import { Container, Heading, Prose, Stack } from '@/components/ui'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function FeatureDetailsList({ sectionId, ...block }: BlockProps<'featureDetailsList'>) {
  const { title } = block
  const rows = block.items ?? []
  if (!rows.length) return null

  return (
    <Section
      autoId={sectionId}
      className="feature-details-list-section general-padding"
      styling={block}
    >
      <Container variant="md">
        <Stack gap={64} mobileGap={52} className="feature-list-inner mx-auto w-full max-w-654 px-8">
          <Heading level={2} className="feature-list-title">
            {title}
          </Heading>
          <div className="feature-details-list">
            {rows.map((item, index) => (
              <div key={item.id ?? index} className="feature-details-list-item">
                <Heading level={3} size={5} uppercase={false} className="capitalize">
                  {item.label}
                </Heading>
                <Prose color="brand" className="feature-details-list-value">
                  {item.value}
                </Prose>
                <Image
                  src="/assets/icons/faq-line.svg"
                  width={638}
                  height={1}
                  alt=""
                  aria-hidden="true"
                  className="feature-details-list-line"
                />
              </div>
            ))}
          </div>
        </Stack>
      </Container>
    </Section>
  )
}
