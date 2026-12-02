import type { Block } from 'payload'

import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Grid of category cards (Stay/Wellness/Experiences style) that collapses to a swipeable carousel on mobile. */
export const ExploreCategories: Block = {
  slug: 'exploreCategories',
  labels: { singular: 'Explore Categories', plural: 'Explore Categories' },
  imageURL: '/assets/blocks/ExploreCategories.png',
  imageAltText: 'Explore categories',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'categories',
              type: 'array',
              label: 'Categories',
              labels: { singular: 'Category', plural: 'Categories' },
              minRows: 1,
              admin: {
                description:
                  'Rows of 3 (then 2, then 1) automatically get a wide/single card treatment on desktop; mobile always shows a swipeable carousel.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                NavigationLinks,
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
