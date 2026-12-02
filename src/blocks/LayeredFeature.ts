import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Two stacked/layered photos beside a heading and a repeatable list of mode/description rows. */
export const LayeredFeature: Block = {
  slug: 'layeredFeature',
  labels: { singular: 'Layered Feature', plural: 'Layered Features' },
  imageURL: '/assets/blocks/LayeredFeature.png',
  imageAltText: 'Layered feature',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'backImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Back Photo',
              required: true,
            },
            MobileImage({ name: 'backImageMobile', label: 'Mobile Back Photo' }),
            {
              name: 'frontImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Front Photo',
              required: true,
            },
            MobileImage({ name: 'frontImageMobile', label: 'Mobile Front Photo' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Getting There' },
            },
            {
              name: 'items',
              type: 'array',
              label: 'Items',
              labels: { singular: 'Item', plural: 'Items' },
              minRows: 1,
              fields: [
                {
                  name: 'mode',
                  type: 'text',
                  label: 'Mode',
                  required: true,
                  admin: { placeholder: 'e.g. By Air' },
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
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
