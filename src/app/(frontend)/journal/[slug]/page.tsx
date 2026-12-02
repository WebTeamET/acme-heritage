import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllJournalSlugs, getJournalBySlug } from '@/lib/journal'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function JournalEntryPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const entry = await getJournalBySlug(slug)

  if (!entry) notFound()

  return <SectionRenderer blocks={entry.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllJournalSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = await getJournalBySlug(slug)

  if (!entry) return {}

  return buildMetadata(entry.meta, entry.name)
}
