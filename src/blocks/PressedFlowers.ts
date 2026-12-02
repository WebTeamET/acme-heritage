import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { stylingTab } from '../fields/styling'

/** Full-bleed decorative photo with a centered card of heading/description/actions. */
export const PressedFlowers: Block = {
  slug: 'pressedFlowers',
  labels: { singular: 'Pressed Flowers', plural: 'Pressed Flowers' },
  imageURL: '/assets/blocks/PressedFlowers.png',
  imageAltText: 'Pressed flowers',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'heading',
              type: 'textarea',
              label: 'Heading',
              required: true,
              admin: {
                placeholder: 'e.g. Experience\nBhutan',
                description: 'Each line breaks onto its own line in the rendered heading.',
              },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'actions',
              type: 'array',
              label: 'Actions',
              labels: { singular: 'Action', plural: 'Actions' },
              minRows: 1,
              maxRows: 2,
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
