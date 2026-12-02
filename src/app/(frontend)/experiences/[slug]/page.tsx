import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { SectionRenderer } from '@/components/SectionRenderer'
import { getAllExperienceSlugs, getExperienceBySlug } from '@/lib/experiences'
import { buildMetadata } from '@/lib/seo'

type PageParams = { slug: string }

export default async function ExperiencePage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params
  const experience = await getExperienceBySlug(slug)

  if (!experience) notFound()

  return <SectionRenderer blocks={experience.layout} />
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const slugs = await getAllExperienceSlugs()

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const experience = await getExperienceBySlug(slug)

  if (!experience) return {}

  return buildMetadata(experience.meta, experience.name)
}
