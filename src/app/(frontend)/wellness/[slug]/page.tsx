import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllWellnessSlugs, getWellnessBySlug } from '@/lib/wellness'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function WellnessPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const wellness = await getWellnessBySlug(slug)

  if (!wellness) notFound()

  return <SectionRenderer blocks={wellness.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllWellnessSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const wellness = await getWellnessBySlug(slug)

  if (!wellness) return {}

  return buildMetadata(wellness.meta, wellness.name)
}
