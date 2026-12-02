'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { Button, Container, Heading, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

type Story = NonNullable<BlockProps<'journalListing'>['stories']>[number]

const STORIES_PER_PAGE = 6

function journalHref(story: Story): string | null {
  const journal = story.journal
  if (!journal || typeof journal === 'number') return null
  return journal.slug ? `/journal/${journal.slug}/` : null
}

function StoryCard({ story, children }: { story: Story; children: ReactNode }) {
  const href = journalHref(story)

  if (href) {
    return (
      <Link
        aria-label={story.title}
        className="stories-card"
        href={href}
        {...(story.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </Link>
    )
  }

  return <div className="stories-card">{children}</div>
}

export function JournalListing({ sectionId, ...block }: BlockProps<'journalListing'>) {
  const stories = (block.stories ?? [])
    .map((story) => {
      const image = resolveMedia(story.image)
      if (!image) return null
      const imageMobile = resolveMedia(story.imageMobile) ?? image
      return { ...story, image, imageMobile }
    })
    .filter((story): story is NonNullable<typeof story> => Boolean(story))

  const [visibleCount, setVisibleCount] = useState(STORIES_PER_PAGE)

  if (!stories.length) return null

  const visibleStories = stories.slice(0, visibleCount)
  const hasMore = visibleCount < stories.length

  return (
    <Section autoId={sectionId} className="stories-section general-padding" styling={block}>
      <Container variant="md">
        <div className="stories-grid">
          {visibleStories.map((story, index) => (
            <StoryCard key={story.id ?? index} story={story}>
              <div className="stories-image">
                <Image
                  alt={story.image.alt}
                  className="stories-image-photo max-1023:hidden"
                  fill
                  sizes="(max-width: 992px) 100vw, 371px"
                  src={story.image.url ?? ''}
                  unoptimized
                />
                {story.imageMobile && (
                  <Image
                    alt={story.imageMobile.alt}
                    className="stories-image-photo 1023:hidden"
                    fill
                    sizes="(max-width: 992px) 100vw, 371px"
                    src={story.imageMobile.url ?? ''}
                    unoptimized
                  />
                )}
              </div>

              <Heading className="stories-title" level={4} uppercase={false}>
                {story.title}
              </Heading>

              {story.description && (
                <Prose className="stories-description" color="brand-light">
                  {story.description}
                </Prose>
              )}

              <Prose className="stories-meta" color="brand">
                {story.category}
                <span className="stories-meta-dot">.</span>
                {story.date}
              </Prose>
            </StoryCard>
          ))}
        </div>

        {block.showCta && hasMore && (
          <div className="mt-100 768:mt-124 flex justify-center items-center">
            <Button
              aria-label="Load more stories"
              color="brand"
              onClick={() => setVisibleCount((count) => count + STORIES_PER_PAGE)}
              type="button"
              variant="outlined"
            >
              {block.cta?.label || 'Load More Stories'}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  )
}
