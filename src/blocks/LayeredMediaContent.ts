import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Checklist, price and CTA beside a layered polaroid photo with a handwritten caption/annotation. */
export const LayeredMediaContent: Block = {
  slug: 'layeredMediaContent',
  labels: { singular: 'Layered Media Content', plural: 'Layered Media Contents' },
  imageURL: '/assets/blocks/LayeredMediaContent.png',
  imageAltText: 'Layered media content',
  dbName: ({ tableName }) => `${tableName}_layered_media`,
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
              admin: { placeholder: "e.g. What's Included" },
            },
            {
              name: 'includedItems',
              type: 'array',
              label: 'Checklist Items',
              labels: { singular: 'Item', plural: 'Items' },
              minRows: 1,
              fields: [{ name: 'item', type: 'text', label: 'Item', required: true }],
            },
            {
              name: 'price',
              type: 'group',
              label: 'Price',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'prefix',
                      type: 'text',
                      label: 'Prefix',
                      defaultValue: 'From',
                      admin: { placeholder: 'e.g. From' },
                    },
                    {
                      name: 'amount',
                      type: 'text',
                      label: 'Amount',
                      required: true,
                      admin: { placeholder: 'e.g. $6,500' },
                    },
                  ],
                },
                {
                  name: 'perPersonNote',
                  type: 'text',
                  label: 'Per-Person Note',
                  admin: { placeholder: 'e.g. per person, based on double occupancy' },
                },
                {
                  name: 'exclusionsNote',
                  type: 'text',
                  label: 'Exclusions Note',
                  admin: { placeholder: 'e.g. Excludes international flights and Bhutan visa' },
                },
              ],
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              fields: Button,
            },
            {
              name: 'media',
              type: 'group',
              label: 'Photo',
              fields: [
                {
                  name: 'bottomImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Bottom Layer Photo',
                  admin: { description: 'Fills the back two polaroid layers.' },
                },
                MobileImage({ name: 'bottomImageMobile', label: 'Mobile Bottom Layer Photo' }),
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Front Photo',
                  required: true,
                  admin: { description: 'Fills the front polaroid layer, next to the caption.' },
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Front Photo' }),
                {
                  name: 'caption',
                  type: 'text',
                  label: 'Caption',
                  admin: { placeholder: 'e.g. Jane Doe - Job Title' },
                },
                {
                  name: 'annotation',
                  type: 'text',
                  label: 'Annotation',
                  admin: {
                    placeholder: 'e.g. Our team will help you plan your trip',
                    description: 'Handwritten-style note pointing at the photo.',
                  },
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
