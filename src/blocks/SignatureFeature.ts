import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Feature panel: one large framed image, two smaller accents, and a text column with a CTA. */
export const SignatureFeature: Block = {
  slug: 'signatureFeature',
  labels: { singular: 'Signature Feature', plural: 'Signature Features' },
  imageURL: '/assets/blocks/SignatureFeature.png',
  imageAltText: 'Signature Feature',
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
              label: 'Main Image',
              required: true,
            },
            MobileImage({ name: 'mainImageMobile', label: 'Mobile Main Image' }),
            {
              name: 'accentImages',
              type: 'array',
              label: 'Accent Images',
              labels: { singular: 'Image', plural: 'Images' },
              minRows: 2,
              maxRows: 2,
              admin: {
                description: 'The two smaller images beside the main one (2 images).',
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
              ],
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Menlha & Healing' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'textAlignment',
              type: 'select',
              label: 'Text Alignment',
              defaultValue: 'bottom',
              options: [
                { label: 'Top', value: 'top' },
                { label: 'Center', value: 'center' },
                { label: 'Bottom', value: 'bottom' },
              ],
              admin: { description: 'Vertical position of the text column beside the images.' },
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
