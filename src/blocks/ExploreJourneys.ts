import type { Block } from 'payload'

import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Full-bleed journey teaser: fixed decorative artwork beside a heading/description/link. */
export const ExploreJourneys: Block = {
  slug: 'exploreJourneys',
  labels: { singular: 'Explore Journeys', plural: 'Explore Journeys' },
  imageURL: '/assets/blocks/ExploreJourneys.png',
  imageAltText: 'Explore journeys',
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
              admin: { placeholder: 'e.g. Embark on a once in a lifetime journey to Bhutan' },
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
              fields: [NavigationLinks],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
