import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Free-form long-form content — headings, paragraphs, inline images — for journal/article pages. */
export const ArticleBody: Block = {
  slug: 'articleBody',
  labels: { singular: 'Article Body', plural: 'Article Bodies' },
  imageURL: '/assets/blocks/ArticleBody.png',
  imageAltText: 'Article body',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'content',
              type: 'richText',
              label: 'Content',
              required: true,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
