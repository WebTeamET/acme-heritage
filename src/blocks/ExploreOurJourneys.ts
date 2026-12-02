import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { OptionalNavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Hover-interactive list of journeys, each revealing its own photo. */
export const ExploreOurJourneys: Block = {
  slug: 'exploreOurJourneys',
  labels: { singular: 'Explore Our Journeys', plural: 'Explore Our Journeys' },
  imageURL: '/assets/blocks/ExploreOurJourneys.png',
  imageAltText: 'Explore our journeys',
  // Must be a function (not a plain string) — a plain string would discard the collection
  // prefix and force every collection to share one physical table, causing cross-collection
  // row collisions. See ImageWithContentAndTitle for the same pattern.
  dbName: ({ tableName }) => `${tableName}_exp_journeys`,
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
              label: 'Mobile Heading',
              defaultValue: 'Venues',
              admin: { description: 'Shown only on mobile, above the list.' },
            },
            {
              name: 'journeys',
              type: 'array',
              label: 'Journeys',
              labels: { singular: 'Journey', plural: 'Journeys' },
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                  admin: { description: 'Shown large on hover/active.' },
                },
                MobileImage({
                  name: 'mobileImage',
                  label: 'Thumbnail Photo',
                  description:
                    'Small thumbnail shown beside the row. Falls back to the photo above when left empty.',
                }),
                {
                  name: 'nights',
                  type: 'text',
                  label: 'Nights',
                  required: true,
                  admin: { placeholder: 'e.g. 3 Nights' },
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                  admin: { placeholder: 'e.g. A First Glimpse of Bhutan' },
                },
                {
                  name: 'destination',
                  type: 'text',
                  label: 'Destination',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
                {
                  name: 'showCta',
                  type: 'checkbox',
                  label: 'Show Button?',
                  defaultValue: false,
                },
                {
                  name: 'cta',
                  type: 'group',
                  label: 'Call to Action',
                  admin: {
                    condition: (_, siblingData) => Boolean(siblingData?.showCta),
                  },
                  fields: [OptionalNavigationLinks],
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
