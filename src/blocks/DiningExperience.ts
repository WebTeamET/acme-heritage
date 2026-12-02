import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { OptionalNavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Two parallax photos beside a heading, description and a link. */
export const DiningExperience: Block = {
  slug: 'diningExperience',
  labels: { singular: 'Dining Experience', plural: 'Dining Experiences' },
  imageURL: '/assets/blocks/DiningExperience.png',
  imageAltText: 'Dining experience',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'baseImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Base Photo',
              required: true,
            },
            MobileImage({ name: 'baseImageMobile', label: 'Mobile Base Photo' }),
            {
              name: 'overlayImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Overlay Photo',
              required: true,
              admin: { description: 'Small photo layered over the base photo.' },
            },
            MobileImage({ name: 'overlayImageMobile', label: 'Mobile Overlay Photo' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Restaurant name' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'cta',
              required: false,
              type: 'group',
              label: 'Call to Action',
              fields: [OptionalNavigationLinks],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
