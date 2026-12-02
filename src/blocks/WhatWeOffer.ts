import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** One offer row: a photo treatment (list / overlay / collage) beside a heading and content. Add multiple blocks for multiple rows. */
export const WhatWeOffer: Block = {
  slug: 'whatWeOffer',
  labels: { singular: 'What We Offer', plural: 'What We Offer' },
  imageURL: '/assets/blocks/WhatWeOffer.png',
  imageAltText: 'What we offer',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'variant',
              type: 'select',
              label: 'Variant',
              required: true,
              defaultValue: 'list',
              options: [
                { label: 'List', value: 'list' },
                { label: 'Overlay', value: 'overlay' },
                { label: 'Collage', value: 'collage' },
              ],
              admin: {
                description:
                  'List shows a bullet list. Overlay shows a small flower photo over the main image. Collage shows two photos side by side with an accent image.',
              },
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. What We Offer' },
            },
            {
              name: 'position',
              type: 'select',
              label: 'Content Position',
              defaultValue: 'top',
              options: [
                { label: 'Top', value: 'top' },
                { label: 'Center', value: 'center' },
                { label: 'Bottom', value: 'bottom' },
              ],
              admin: { description: 'Vertical position of content column beside photo.' },
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
              required: true,
              admin: { description: 'Main photo — the first collage photo when Variant is Collage.' },
            },
            MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
            {
              name: 'flagImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Prayer Flag Garland',
              admin: {
                description: 'Optional decorative flag garland draped diagonally behind the row.',
              },
            },
            MobileImage({ name: 'flagImageMobile', label: 'Mobile Prayer Flag Garland' }),
            {
              name: 'listItems',
              type: 'array',
              label: 'List Items',
              minRows: 1,
              admin: { condition: (_, siblingData) => siblingData?.variant === 'list' },
              fields: [{ name: 'item', type: 'text', label: 'Item', required: true }],
            },
            {
              name: 'overlayImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Overlay Photo',
              admin: {
                description: 'Small decorative photo overlapping the main image.',
                condition: (_, siblingData) => siblingData?.variant === 'overlay',
              },
            },
            MobileImage({
              name: 'overlayImageMobile',
              label: 'Mobile Overlay Photo',
              condition: (_, siblingData) => siblingData?.variant === 'overlay',
            }),
            {
              name: 'secondImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Second Photo',
              admin: { condition: (_, siblingData) => siblingData?.variant === 'collage' },
            },
            MobileImage({
              name: 'secondImageMobile',
              label: 'Mobile Second Photo',
              condition: (_, siblingData) => siblingData?.variant === 'collage',
            }),
            {
              name: 'accentImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Accent Photo',
              admin: {
                description: 'Small decorative photo overlapping the collage.',
                condition: (_, siblingData) => siblingData?.variant === 'collage',
              },
            },
            MobileImage({
              name: 'accentImageMobile',
              label: 'Mobile Accent Photo',
              condition: (_, siblingData) => siblingData?.variant === 'collage',
            }),
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
              admin: { description: 'Shown below the list/photo content for every variant.' },
            },
            {
              name: 'showCta',
              type: 'checkbox',
              label: 'Show Call to Action',
              defaultValue: true,
              admin: { condition: (_, siblingData) => siblingData?.variant !== 'list' },
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              admin: {
                condition: (_, siblingData) =>
                  siblingData?.variant !== 'list' && Boolean(siblingData?.showCta),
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
