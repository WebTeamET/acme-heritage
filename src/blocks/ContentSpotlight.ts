import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Full-width photo with a heading/description/CTA row beneath it. */
export const ContentSpotlight: Block = {
  slug: 'contentSpotlight',
  labels: { singular: 'Content Spotlight', plural: 'Content Spotlights' },
  imageURL: '/assets/blocks/ContentSpotlight.png',
  imageAltText: 'Content spotlight',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
              required: true,
            },
            MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Outdoor Dining' },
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
