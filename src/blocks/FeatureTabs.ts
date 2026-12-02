import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Scroll-pinned hero that crossfades through selected Stays; all content comes from each stay's Feature Card tab. */
export const FeatureTabs: Block = {
  slug: 'featureTabs',
  labels: { singular: 'Feature Tabs', plural: 'Feature Tabs' },
  imageURL: '/assets/blocks/FeatureTabs.png',
  imageAltText: 'Feature tabs',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'stays',
              type: 'relationship',
              relationTo: 'stays',
              hasMany: true,
              required: true,
              minRows: 1,
              label: 'Stays',
              admin: {
                description:
                  'Each stay pins for its own scroll segment, in the order selected here: its Feature Card background image crossfades and the progress item below fills in as the visitor scrolls through it.',
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
