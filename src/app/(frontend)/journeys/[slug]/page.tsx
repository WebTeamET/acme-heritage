import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllJourneySlugs, getJourneyBySlug } from '@/lib/journeys'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function JourneyPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const journey = await getJourneyBySlug(slug)

  if (!journey) notFound()

  return <SectionRenderer blocks={journey.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllJourneySlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const journey = await getJourneyBySlug(slug)

  if (!journey) return {}

  return buildMetadata(journey.meta, journey.name)
}
