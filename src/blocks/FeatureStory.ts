import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Layered polaroid photo beside a heading/description/CTA, with a noise-textured photo. */
export const FeatureStory: Block = {
  slug: 'featureStory',
  labels: { singular: 'Feature Story', plural: 'Feature Stories' },
  imageURL: '/assets/blocks/FeatureStory.png',
  imageAltText: 'Feature story',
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
            MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Mad Monk Bar' },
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
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
