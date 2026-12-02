import type { Page } from '@/payload-types'

export type PageBlock = NonNullable<Page['layout']>[number]

export type BlockType = PageBlock['blockType']

/** Block fields plus its resolved section id, e.g. `BlockProps<'testimonial-card'>`. */
export type BlockProps<T extends BlockType> = Extract<PageBlock, { blockType: T }> & {
  sectionId: string
}
