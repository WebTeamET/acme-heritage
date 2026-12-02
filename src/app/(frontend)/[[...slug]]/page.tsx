import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllPageSlugs, getPageBySlug, isHomeSlug, resolvePageSlug } from '@/lib/pages'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug?: string[] }

/** Every page, `/` included — an optional catch-all so the home page needs no separate route. */
export default async function DynamicPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const page = await getPageBySlug(resolvePageSlug(slug))

  if (!page) notFound()

  const { isEnabled: isDraft } = await draftMode()

  return (
    <>
      {isDraft && <LivePreviewListener />}
      <SectionRenderer blocks={page.layout} />
    </>
  )
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllPageSlugs()

  return slugs.map((slug) => (isHomeSlug(slug) ? { slug: [] } : { slug: slug.split('/') }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(resolvePageSlug(slug))

  if (!page) return {}

  return buildMetadata(page.meta, page.title)
}
