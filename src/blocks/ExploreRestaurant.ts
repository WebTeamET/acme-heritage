import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Parallax main photo with a polaroid overlay, beside a heading/description/CTA. */
export const ExploreRestaurant: Block = {
  slug: 'exploreRestaurant',
  labels: { singular: 'Explore Restaurant', plural: 'Explore Restaurants' },
  imageURL: '/assets/blocks/ExploreRestaurant.png',
  imageAltText: 'Explore restaurant',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'mainImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Main Photo',
              required: true,
            },
            MobileImage({ name: 'mainImageMobile', label: 'Mobile Main Photo' }),
            {
              name: 'polaroidImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Polaroid Photo',
              required: true,
            },
            MobileImage({ name: 'polaroidImageMobile', label: 'Mobile Polaroid Photo' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Gawa Restaurant' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'showCta',
              type: 'checkbox',
              label: 'Show Call to Action',
              defaultValue: true,
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showCta),
              },
              fields: [NavigationLinks],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
