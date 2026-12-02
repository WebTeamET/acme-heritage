import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Two feature photos either side of a text column, with an optional flower accent between them. */
export const FeatureHighlight: Block = {
  slug: 'featureHighlight',
  labels: { singular: 'Feature Highlight', plural: 'Feature Highlights' },
  imageURL: '/assets/blocks/FeatureHighlight.png',
  imageAltText: 'Feature Highlight',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'mobileVariant',
              type: 'select',
              label: 'Mobile Layout',
              defaultValue: 'stacked',
              options: [
                { label: 'Stacked', value: 'stacked' },
                { label: 'Overlap', value: 'overlap' },
              ],
              admin: {
                description:
                  'Overlap replaces the mobile left image with a layered preview built from the Right and Left images.',
              },
            },
            {
              name: 'leftImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Left Image',
              required: true,
            },
            MobileImage({ name: 'leftImageMobile', label: 'Mobile Left Image' }),
            {
              name: 'rightImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Right Image',
              required: true,
            },
            MobileImage({ name: 'rightImageMobile', label: 'Mobile Right Image' }),
            {
              name: 'hasFlowerAccent',
              type: 'checkbox',
              label: 'Show Flower Accent',
              defaultValue: false,
            },
            {
              name: 'flowerImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Flower Accent',
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.hasFlowerAccent),
              },
            },
            MobileImage({
              name: 'flowerImageMobile',
              label: 'Mobile Flower Accent',
              condition: (_, siblingData) => Boolean(siblingData?.hasFlowerAccent),
            }),
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Soil. Sustenance. Soul.' },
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
              admin: { description: 'Vertical position of the text column between the images.' },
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
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
