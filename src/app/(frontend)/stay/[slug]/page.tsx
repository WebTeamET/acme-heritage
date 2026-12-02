import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllStaySlugs, getStayBySlug } from '@/lib/stays'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function StayPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const stay = await getStayBySlug(slug)

  if (!stay) notFound()

  return <SectionRenderer blocks={stay.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllStaySlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const stay = await getStayBySlug(slug)

  if (!stay) return {}

  return buildMetadata(stay.meta, stay.name)
}
