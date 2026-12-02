import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllEventSlugs, getEventBySlug } from '@/lib/events'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function EventPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) notFound()

  return <SectionRenderer blocks={event.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllEventSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) return {}

  return buildMetadata(event.meta, event.name)
}
