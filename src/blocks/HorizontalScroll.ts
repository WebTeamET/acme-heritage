import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Scroll-pinned horizontal track: background map, a journey card, a memo note, a destination postcard, and a closing note. */
export const HorizontalScroll: Block = {
  slug: 'horizontalScroll',
  labels: { singular: 'Horizontal Scroll', plural: 'Horizontal Scrolls' },
  imageURL: '/assets/blocks/HorizontalScroll.png',
  imageAltText: 'Horizontal Scroll',
  // Must be a function (not a plain string) — a plain string would discard the collection
  // prefix and force every collection to share one physical table, causing cross-collection
  // row collisions. See ImageWithContentAndTitle for the same pattern.
  dbName: ({ tableName }) => `${tableName}_horiz_scroll`,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              required: true,
            },
            MobileImage({ name: 'backgroundImageMobile', label: 'Mobile Background Image' }),
            {
              name: 'mapImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Map Illustration',
              admin: { description: 'Decorative map behind the scrolling track.' },
            },
            MobileImage({ name: 'mapImageMobile', label: 'Mobile Map Illustration' }),
            {
              name: 'journey',
              type: 'group',
              label: 'Journey Card (e.g. "Shape a Trip Around You")',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Shape a Trip Around You' },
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
                  fields: [NavigationLinks],
                },
              ],
            },
            {
              name: 'memo',
              type: 'group',
              label: 'Memo Note',
              admin: {
                description:
                  'Small faded photo with a caption, layered near the journey card.',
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
                {
                  name: 'text',
                  type: 'textarea',
                  label: 'Caption Text',
                },
              ],
            },
            {
              name: 'postcard',
              type: 'group',
              label: 'Destination Postcard (e.g. "Paro, Bhutan")',
              fields: [
                {
                  name: 'postcardBackgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Postcard Background',
                  admin: { description: 'Frame/backdrop behind the postcard illustration.' },
                },
                MobileImage({
                  name: 'postcardBackgroundImageMobile',
                  label: 'Mobile Postcard Background',
                }),
                {
                  name: 'postcardImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Postcard Illustration',
                  required: true,
                },
                MobileImage({ name: 'postcardImageMobile', label: 'Mobile Postcard Illustration' }),
                {
                  name: 'stampImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Postage Stamp',
                },
                MobileImage({ name: 'stampImageMobile', label: 'Mobile Postage Stamp' }),
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Paro, Bhutan' },
                },
                {
                  name: 'location',
                  type: 'text',
                  label: 'Location Line',
                  admin: { placeholder: 'e.g. Satsam Chorten, Paro District' },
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
                  fields: [NavigationLinks],
                },
              ],
            },
            {
              name: 'closing',
              type: 'group',
              label: 'Closing Note',
              admin: { description: 'Tilted photo at the end of the scroll track.' },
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
          ],
        },
        stylingTab,
      ],
    },
  ],
}
