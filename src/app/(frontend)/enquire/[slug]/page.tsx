import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderForm } from '@/components/forms/RenderForm'
import { Container, Heading, Prose, Stack } from '@/components/ui'
import { getAllEnquirySlugs, getEnquiryBySlug } from '@/lib/enquiries'
import { buildMetadata } from '@/lib/seo'
import { cn } from '@/lib/utils'

type PageParams = { slug: string }

export default async function EnquireDetailPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const enquiry = await getEnquiryBySlug(slug)

  if (!enquiry || typeof enquiry.form !== 'object' || !enquiry.form) notFound()

  const { form } = enquiry

  return (
    <>
      {(form.eyebrow || form.title || form.description) && (
        <section className={cn('content-intro-section 992:pt-220 992:pb-74 pt-182 pb-19')}>
          <Container>
            <Stack
              gap={26}
              mobileGap={18}
              className={cn('mx-auto max-w-500 items-center justify-center text-center')}
            >
              {form.eyebrow && (
                <div className={cn('pre-heading', 'justify-center', 'content-intro-eyebrow')}>
                  <span>{form.eyebrow}</span>
                </div>
              )}
              {form.title && (
                <Heading level={1} size={2} className={cn('mb-6')}>
                  {form.title}
                </Heading>
              )}
              {form.description && <Prose color="brand-light">{form.description}</Prose>}
            </Stack>
          </Container>
        </section>
      )}

      <section className={cn('common-enquire-section 992:pt-100 992:pb-250! pt-50 pb-132')}>
        <Container variant="md">
          <div className={cn('inner-enquiry')}>
            <RenderForm form={form} />
          </div>
        </Container>
      </section>
    </>
  )
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllEnquirySlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const enquiry = await getEnquiryBySlug(slug)

  if (!enquiry) return {}

  return buildMetadata(enquiry.meta, enquiry.title)
}
