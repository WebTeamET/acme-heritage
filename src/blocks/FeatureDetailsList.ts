import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Title followed by a list of label/value detail rows. */
export const FeatureDetailsList: Block = {
  slug: 'featureDetailsList',
  labels: { singular: 'Feature Details List', plural: 'Feature Details Lists' },
  imageURL: '/assets/blocks/FeatureDetailsList.png',
  imageAltText: 'Feature details list',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Title',
              required: true,
              admin: { placeholder: 'e.g. Spa Details' },
            },
            {
              name: 'items',
              type: 'array',
              label: 'Items',
              labels: { singular: 'Item', plural: 'Items' },
              minRows: 1,
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Label',
                  required: true,
                  admin: { placeholder: 'e.g. Duration' },
                },
                {
                  name: 'value',
                  type: 'text',
                  label: 'Value',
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
