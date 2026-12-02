import Image from 'next/image'
import Link from 'next/link'

import { Carousel } from '@/components/Carousel'
import { resolveHref } from '@/components/CMSLink'
import { Container } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

type Category = NonNullable<BlockProps<'exploreCategories'>['categories']>[number]

const MAX_CATEGORIES_PER_ROW = 3

function groupCategoriesIntoRows(categories: Category[]): Category[][] {
  const rows: Category[][] = []
  for (let index = 0; index < categories.length; index += MAX_CATEGORIES_PER_ROW) {
    rows.push(categories.slice(index, index + MAX_CATEGORIES_PER_ROW))
  }
  return rows
}

function ExploreCategoryCard({
  category,
  wide = false,
  single = false,
}: {
  category: Category
  wide?: boolean
  single?: boolean
}) {
  const image = resolveMedia(category.image as number | Media)
  if (!image) return null

  return (
    <Link
      aria-label={`Explore ${category.label}`}
      className={cn(
        'explore-categories-card',
        wide && 'explore-categories-card-wide',
        single && 'explore-categories-card-single',
      )}
      href={resolveHref(category)}
      {...(category.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Image
        alt={image.alt}
        className={cn('explore-categories-image')}
        fill
        sizes={
          single
            ? '(max-width: 1023px) 71vw, 100vw'
            : wide
              ? '(max-width: 1023px) 71vw, 683px'
              : '(max-width: 1023px) 71vw, 448px'
        }
        src={image.url ?? ''}
        unoptimized
      />

      <span className={cn('explore-categories-label')}>
        <Image
          alt=""
          aria-hidden="true"
          className={cn('explore-categories-label-bg')}
          fill
          sizes="(max-width: 1023px) 60vw, 232px"
          src="/assets/backgrounds/accomodation-card-label-bg.webp"
          unoptimized
        />
        {/* <span className={cn('btn-link btn-link-brand explore-categories-label-text !text-18')}>
          {category.label}
        </span> */}
         <span className={cn('explore-categories-label-text')}>
          <span className={cn('explore-categories-label-underline')}>{category.label}</span>
        </span>
      </span>
    </Link>
  )
}

export function ExploreCategories({ sectionId, ...block }: BlockProps<'exploreCategories'>) {
  const items = block.categories ?? []
  if (!items.length) return null

  const rows = groupCategoriesIntoRows(items)

  return (
    <Section
      autoId={sectionId}
      className={cn('explore-categories-section max-1023:px-0')}
      styling={block}
    >
      <Container className="max-992:px-0">
      <div className={cn('explore-categories-grid')}>
        {rows.map((row, rowIndex) => (
          <div
            className={cn('explore-categories-row', `explore-categories-row-${row.length}`)}
            key={row.map((category) => category.id ?? category.label).join('-') || rowIndex}
          >
            {row.map((category, index) => (
              <ExploreCategoryCard
                category={category}
                key={category.id ?? index}
                single={row.length === 1}
                wide={row.length === 2}
              />
            ))}
          </div>
        ))}
      </div>

      <div className={cn('explore-categories-carousel-wrapper')}>
        {items.length === 1 ? (
          <div
            className={cn(
              'explore-categories-viewport explore-categories-viewport-inset explore-categories-single-wrapper',
            )}
          >
            <ExploreCategoryCard category={items[0]!} />
          </div>
        ) : items.length === 2 ? (
          <Carousel
            autoplay
            className={cn('explore-categories-viewport explore-categories-viewport-inset')}
            options={{
              align: 'start',
              loop: true,
              watchDrag: true,
            }}
            slideClassName="explore-categories-slide explore-categories-slide-single"
            trackClassName="explore-categories-track"
          >
            {items.map((category, index) => (
              <ExploreCategoryCard category={category} key={category.id ?? index} />
            ))}
          </Carousel>
        ) : (
          <Carousel
            className={cn('explore-categories-viewport')}
            clickToCenter
            options={{
              align: 'center',
              loop: true,
              watchDrag: true,
            }}
            slideClassName="explore-categories-slide"
            trackClassName="explore-categories-track"
          >
            {items.map((category, index) => (
              <ExploreCategoryCard category={category} key={category.id ?? index} />
            ))}
          </Carousel>
        )}
      </div>
      </Container>
    </Section>
  )
}
