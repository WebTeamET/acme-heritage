import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllOurStorySlugs, getOurStoryBySlug } from '@/lib/ourStory'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function OurStoryPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const entry = await getOurStoryBySlug(slug)

  if (!entry) notFound()

  return <SectionRenderer blocks={entry.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllOurStorySlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = await getOurStoryBySlug(slug)

  if (!entry) return {}

  return buildMetadata(entry.meta, entry.name)
}
