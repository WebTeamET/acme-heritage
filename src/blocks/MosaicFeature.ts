import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { stylingTab } from '../fields/styling'

/** Three polaroid photos (desktop) or one (mobile) beside a heading/description/CTA. */
export const MosaicFeature: Block = {
  slug: 'mosaicFeature',
  labels: { singular: 'Mosaic Feature', plural: 'Mosaic Features' },
  imageURL: '/assets/blocks/MosaicFeature.png',
  imageAltText: 'Mosaic feature',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'photos',
              type: 'array',
              label: 'Photos',
              labels: { singular: 'Photo', plural: 'Photos' },
              minRows: 1,
              maxRows: 3,
              admin: { description: 'Shown side by side on desktop (up to 3).' },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
              ],
            },
            {
              name: 'mobilePhoto',
              type: 'upload',
              relationTo: 'media',
              label: 'Mobile Photo',
              admin: { description: 'The single photo shown on mobile viewports.' },
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Pizza Patio' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
