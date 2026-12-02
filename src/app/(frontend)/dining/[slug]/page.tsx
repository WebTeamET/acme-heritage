import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllDiningSlugs, getDiningBySlug } from '@/lib/dining'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function DiningPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const dining = await getDiningBySlug(slug)

  if (!dining) notFound()

  return <SectionRenderer blocks={dining.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllDiningSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const dining = await getDiningBySlug(slug)

  if (!dining) return {}

  return buildMetadata(dining.meta, dining.name)
}
