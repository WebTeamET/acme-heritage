import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Main photo beside a heading/text column, with a small polaroid-style accent image and a CTA. */
export const ContentHighlight: Block = {
  slug: 'contentHighlight',
  labels: { singular: 'Content Highlight', plural: 'Content Highlights' },
  imageURL: '/assets/blocks/contentHighlight.png',
  imageAltText: 'content Highlight',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'mainImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Main Image',
              required: true,
            },
            MobileImage({ name: 'mainImageMobile', label: 'Mobile Main Image' }),
            {
              name: 'accentImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Accent Image',
              admin: { description: 'Small polaroid-style photo beside the text column.' },
              required: true,
            },
            MobileImage({ name: 'accentImageMobile', label: 'Mobile Accent Image' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Events' },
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
