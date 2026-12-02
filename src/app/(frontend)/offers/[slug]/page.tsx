import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllOfferSlugs, getOfferBySlug } from '@/lib/offers'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function OfferPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const offer = await getOfferBySlug(slug)

  if (!offer) notFound()

  return <SectionRenderer blocks={offer.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllOfferSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const offer = await getOfferBySlug(slug)

  if (!offer) return {}

  return buildMetadata(offer.meta, offer.name)
}
