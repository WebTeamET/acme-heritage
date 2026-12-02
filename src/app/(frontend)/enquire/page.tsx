import Image from 'next/image'
import type { Metadata } from 'next'

import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { getAllEnquiries } from '@/lib/enquiries'
import { getEnquirePageSettings } from '@/lib/globals'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Enquire' }

export default async function EnquireIndexPage() {
  const [enquiries, pageSettings] = await Promise.all([getAllEnquiries(), getEnquirePageSettings()])

  return (
    <>
      <section className={cn('content-intro-section 992:pt-220 992:pb-77 pt-182 pb-19')}>
        <Container>
          <Stack
            gap={26}
            mobileGap={18}
            className={cn('mx-auto max-w-500 items-center justify-center text-center')}
          >
            {pageSettings.eyebrow && (
              <div className={cn('pre-heading', 'justify-center', 'content-intro-eyebrow')}>
                <span>{pageSettings.eyebrow}</span>
              </div>
            )}
            {pageSettings.heading && (
              <Heading level={1} size={2} className={cn('mb-6')}>
                {pageSettings.heading}
              </Heading>
            )}
            {pageSettings.description && (
              <Prose color="brand-light">{pageSettings.description}</Prose>
            )}
          </Stack>
        </Container>
      </section>

      <section className={cn('enquiry-options-section 992:pt-78 992:pb-128 pt-31 pb-100')}>
        <Container variant="md">
          <Stack
            className={cn('enquiry-options-list group/list 992:max-w-708 992:mx-auto')}
            direction="col"
            gap={0}
            mobileGap={24}
          >
            {enquiries.map((enquiry) => {
              if (typeof enquiry.form !== 'object' || !enquiry.form) return null

              const href = `/enquire/${enquiry.slug}/`
              const ctaLabel = enquiry.buttonText || enquiry.form.submitButtonLabel || 'Enquire Now'
              const description = enquiry.form.description

              return (
                <div className={cn('enquiry-options-item')} key={enquiry.id}>
                  <Stack
                    className={cn('enquiry-options-row max-992:items-center')}
                    direction="row"
                    align="end"
                    gap={24}
                    justify="between"
                    mobileDirection="col"
                    mobileGap={12}
                  >
                    <Stack
                      className={cn('enquiry-options-content max-992:items-center')}
                      direction="col"
                      gap={9}
                      mobileGap={14}
                    >
                      <Heading
                        className={cn('enquiry-options-title enquiry-options-fade max-992:hidden')}
                        color="brand"
                        level={3}
                        size={4}
                        uppercase={false}
                      >
                        {enquiry.title}
                      </Heading>

                      <Button
                        aria-label={ctaLabel}
                        as="a"
                        className={cn('enquiry-options-mobile-cta')}
                        color="brand"
                        href={href}
                        variant="link"
                      >
                        {ctaLabel}
                      </Button>

                      {description && (
                        <Prose
                          className={cn(
                            'enquiry-options-description enquiry-options-description-fade',
                          )}
                          color="brand"
                        >
                          {description}
                        </Prose>
                      )}
                    </Stack>

                    <Button
                      aria-label={ctaLabel}
                      as="a"
                      className={cn('enquiry-options-cta enquiry-options-fade')}
                      color="brand"
                      href={href}
                      variant="outlined"
                    >
                      {ctaLabel}
                    </Button>
                  </Stack>

                  <Image
                    alt=""
                    aria-hidden="true"
                    className={cn('enquiry-options-divider enquiry-options-fade max-992:hidden')}
                    height={1}
                    src="/assets/icons/enquiry-options-divider.svg"
                    width={708}
                  />
                </div>
              )
            })}
          </Stack>

          <div className={cn('max-992:mt-100 mt-123 flex justify-center')}>
            <Button aria-label="Back to Acme Heritage" as="a" color="brand" href="/" variant="outlined">
              Back to Acme Heritage
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
