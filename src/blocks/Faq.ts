import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Accordion of question/answer pairs. */
export const Faq: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  imageURL: '/assets/blocks/Faq.png',
  imageAltText: 'Faq',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              defaultValue: 'Frequently asked questions',
            },
            {
              name: 'items',
              type: 'array',
              label: 'Questions',
              labels: { singular: 'Question', plural: 'Questions' },
              minRows: 1,
              fields: [
                {
                  name: 'question',
                  type: 'text',
                  label: 'Question',
                  required: true,
                },
                {
                  name: 'answer',
                  type: 'textarea',
                  label: 'Answer',
                  required: true,
                },
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
