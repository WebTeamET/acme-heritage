import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Full-bleed venue slider (desktop) / stacked list (mobile), each item with a title, tag and description. */
export const SliderWithContent: Block = {
  slug: 'sliderWithContent',
  labels: { singular: 'Slider With Content', plural: 'Slider With Content' },
  imageURL: '/assets/blocks/SliderWithContent.png',
  imageAltText: 'Slider with content',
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
              defaultValue: 'Venues',
            },
            {
              name: 'items',
              type: 'array',
              label: 'Venues',
              labels: { singular: 'Venue', plural: 'Venues' },
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                  admin: { placeholder: 'e.g. Courtyard' },
                },
                {
                  name: 'tag',
                  type: 'text',
                  label: 'Tag',
                  admin: { placeholder: 'e.g. Daily — Included with stay' },
                },
                {
                  name: 'description',
                  type: 'text',
                  label: 'Description',
                  admin: { placeholder: 'e.g. Ceremonies, dinners, receptions' },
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
