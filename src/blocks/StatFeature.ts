import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Heading and intro text beside a stacked photo, with a repeatable list of stat value/label rows. */
export const StatFeature: Block = {
  slug: 'statFeature',
  labels: { singular: 'Stat Feature', plural: 'Stat Features' },
  imageURL: '/assets/blocks/StatFeature.png',
  imageAltText: 'Stat feature',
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
              admin: { placeholder: 'e.g. A Hotel That Belongs to Its Valley' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'stats',
              type: 'array',
              label: 'Stats',
              labels: { singular: 'Stat', plural: 'Stats' },
              minRows: 1,
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'value',
                      type: 'text',
                      label: 'Value',
                      required: true,
                      admin: { placeholder: 'e.g. 100%' },
                    },
                    {
                      name: 'label',
                      type: 'text',
                      label: 'Label',
                      required: true,
                      admin: { placeholder: 'e.g. Bhutanese Staff' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
              required: true,
            },
            MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
          ],
        },
        stylingTab,
      ],
    },
  ],
}
