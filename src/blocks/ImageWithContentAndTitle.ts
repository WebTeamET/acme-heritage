import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Single featured offer/highlight: parallax photo beside category/title/price/meta/description/CTA. */
export const ImageWithContentAndTitle: Block = {
  slug: 'imageWithContentAndTitle',
  labels: { singular: 'Image With Content And Title', plural: 'Image With Content And Title' },
  imageURL: '/assets/blocks/ImageWithContentAndTitle.png',
  imageAltText: 'Image with content and title',
  // Shortened for the DB: the default `image_with_content_and_title` combined with the nested
  // cta mobile-style/variant enums pushes several collection slugs past SQLite's 63-char
  // identifier limit. Must be a function (not a plain string) — a plain string would discard the
  // collection prefix and force every collection to share one physical table, causing
  // cross-collection row collisions.
  dbName: ({ tableName }) => `${tableName}_img_content_title`,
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
              name: 'showImageOnMobile',
              type: 'checkbox',
              label: 'Show Image on Mobile?',
              defaultValue: true,
            },
            {
              name: 'category',
              type: 'text',
              label: 'Category',
              required: true,
              admin: { placeholder: 'e.g. Winter Retreat 2026' },
            },
            {
              name: 'title',
              type: 'text',
              label: 'Title',
              required: true,
              admin: { placeholder: 'e.g. The Quiet Season' },
            },
            {
              name: 'price',
              type: 'text',
              label: 'Price',
              admin: { placeholder: 'e.g. From $6,500' },
            },
            {
              name: 'metaPlacement',
              type: 'select',
              label: 'Meta Line Placement',
              required: true,
              defaultValue: 'price',
              options: [
                { label: 'Below Price', value: 'price' },
                { label: 'Below Description', value: 'description' },
              ],
            },
            {
              name: 'meta',
              type: 'array',
              label: 'Meta Lines',
              labels: { singular: 'Line', plural: 'Lines' },
              admin: {
                description: 'Small dot-separated notes, e.g. "Based on double occupancy".',
              },
              fields: [
                {
                  name: 'text',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
              required: true,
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
