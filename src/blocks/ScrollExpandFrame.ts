import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Scroll-pinned section: heading/text/CTA beside an image that expands full-width as the section scrolls. */
export const ScrollExpandFrame: Block = {
  slug: 'scrollExpandFrame',
  labels: { singular: 'Scroll Expand Frame', plural: 'Scroll Expand Frames' },
  imageURL: '/assets/blocks/ScrollExpandFrame.png',
  imageAltText: 'Scroll Expand Frame',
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
              label: 'Image',
              required: true,
            },
            MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
            {
              name: 'expandImage',
              type: 'checkbox',
              label: 'Expand Image to Full Width?',
              defaultValue: true,
              admin: {
                description: 'When enabled, the image expands to full width as the section scrolls.',
              },
            },
            {
              name: 'heading',
              type: 'textarea',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Not Activities. Experiences.' },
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
