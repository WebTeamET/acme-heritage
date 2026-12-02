import { RichText } from '@payloadcms/richtext-lexical/react'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'

import { Container, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { groupRichTextImages } from '@/lib/richTextImageGroups'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

const jsxConverters: JSXConvertersFunction<never> = ({ defaultConverters }) => ({
  ...defaultConverters,
  uploadGroup: ({ node }) => {
    const images = (node.images as { value: unknown }[]) ?? []

    return (
      <div className={cn('article-image-group', `article-image-group--${images.length}`)}>
        {images.map((image, i) => {
          const media = resolveMedia(image.value as never)
          if (!media?.url) return null

          return (
            <Image
              key={i}
              src={media.url}
              alt={media.alt ?? ''}
              width={media.width ?? 1600}
              height={media.height ?? 1200}
            />
          )
        })}
      </div>
    )
  },
})

export function ArticleBody({ sectionId, ...block }: BlockProps<'articleBody'>) {
  const { content } = block
  if (!content) return null

  const groupedContent = {
    ...content,
    root: {
      ...content.root,
      children: groupRichTextImages(content.root.children as never),
    },
  }

  return (
    <Section autoId={sectionId} className={cn('article-body-section py-30 768:py-50')} styling={block}>
      <Container variant="md">
        <div className='max-w-910 mx-auto'>
        <Prose className={cn('max-w-none', 'prose-headings:mt-32 768:prose-headings:mt-64')}>
          <RichText data={groupedContent as never} converters={jsxConverters} />
          {/* <RichText data={content} /> */}
        </Prose>
        </div>
      </Container>
    </Section>
  )
}
