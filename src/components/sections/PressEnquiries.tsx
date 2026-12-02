import { cn } from '@/lib/utils'
import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { resolveHref } from '@/components/CMSLink'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function PressEnquiries({ sectionId, ...block }: BlockProps<'pressEnquiries'>) {
  const { heading, contacts, cta } = block
  const href = cta?.label ? resolveHref(cta) : null

  return (
    <Section autoId={sectionId} className={cn('press-enquiries-section py-50 768:py-80')} styling={block}>
      <Container variant="xl">
        <Stack align="start" gap={40} mobileGap={12} className='content-block'>
          <Heading className={cn('press-enquiries-heading max-w-446 max-768:max-w-303')} level={2} size={3}>
            {heading}
          </Heading>

          <Stack align="start" gap={32} mobileGap={24}>
            {(contacts ?? []).length > 0 && (
              <Prose color="brand-light">
                <span>
                  {(contacts ?? []).map((contact, index) => (
                    <span key={contact.id}>
                      {index > 0 && <span className="px-12">|</span>}
                      <a
                        className={cn('no-underline hover:underline')}
                        href={
                          contact.type === 'phone'
                            ? `tel:${contact.value.replace(/[^+\d]/g, '')}`
                            : `mailto:${contact.value}`
                        }
                      >
                        {contact.value}
                      </a>
                    </span>
                  ))}
                </span>
              </Prose>
            )}

            {href && (
              <Button
                aria-label={cta.label}
                as="a"
                color="brand"
                href={href}
                variant="outlined"
                {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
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
