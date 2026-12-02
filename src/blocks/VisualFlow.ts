import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Scroll-pinned section: heading/text/CTA beside an image that cycles through the array, the last of which expands full-width. */
export const VisualFlow: Block = {
  slug: 'visualFlow',
  labels: { singular: 'Visual Flow', plural: 'Visual Flows' },
  imageURL: '/assets/blocks/VisualFlow.png',
  imageAltText: 'Visual Flow',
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
            {
              name: 'expandLastImage',
              type: 'checkbox',
              label: 'Expand Last Image to Full Width?',
              defaultValue: true,
              admin: {
                description:
                  'When enabled, the last image expands to full width once the cycle reaches it.',
              },
            },
            {
              name: 'images',
              type: 'array',
              label: 'Images',
              labels: { singular: 'Image', plural: 'Images' },
              minRows: 2,
              required: true,
              admin: {
                description: 'Images cycle through in order as the section scrolls.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
