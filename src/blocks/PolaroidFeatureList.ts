import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Captioned polaroid photo beside a heading, intro text and a repeatable list of title/description points. */
export const PolaroidFeatureList: Block = {
  slug: 'polaroidFeatureList',
  labels: { singular: 'Polaroid Feature List', plural: 'Polaroid Feature Lists' },
  imageURL: '/assets/blocks/PolaroidFeatureList.png',
  imageAltText: 'Polaroid feature list',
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
            MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
            {
              name: 'caption',
              type: 'text',
              label: 'Caption',
              admin: { placeholder: 'e.g. A country that chose a different path' },
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Bhutan and the Pursuit of Gross National Happiness' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'items',
              type: 'array',
              label: 'Points',
              labels: { singular: 'Point', plural: 'Points' },
              minRows: 1,
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                  admin: { placeholder: 'e.g. Cultural Preservation' },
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
