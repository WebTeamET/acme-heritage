import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { OptionalNavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Satellite map with clickable pins, each syncing to a carousel of nearby points of interest. */
export const LocationMap: Block = {
  slug: 'locationMap',
  labels: { singular: 'Location Map', plural: 'Location Maps' },
  imageURL: '/assets/blocks/LocationMap.png',
  imageAltText: 'Location map',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'points',
              type: 'array',
              label: 'Points of Interest',
              labels: { singular: 'Point', plural: 'Points' },
              minRows: 1,
              maxRows: 5,
              admin: {
                description:
                  'Each pin position on the map is fixed by design — add up to 5 points, in order (heritage, airport, dzong, taktsang, kyichu lhakhang).',
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
                {
                  name: 'showCta',
                  type: 'checkbox',
                  label: 'Show Call to Action',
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
