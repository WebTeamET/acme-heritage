import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Pinned horizontal scroll track for a journey's day-by-day itinerary: a day card with a memo note, a postcard-shaped day, a decorative feature photo, and a closing day card. */
export const JourneyHorizontalScroll: Block = {
  slug: 'journeyHorizontalScroll',
  labels: { singular: 'Journey Horizontal Scroll', plural: 'Journey Horizontal Scrolls' },
  imageURL: '/assets/blocks/JourneyHorizontalScroll.png',
  imageAltText: 'Journey Horizontal Scroll',
  dbName: ({ tableName }) => `${tableName}_journey_scroll`,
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
            {
              name: 'flowerImage1',
              type: 'upload',
              relationTo: 'media',
              label: 'Flower Accent 1',
            },
            {
              name: 'flowerImage2',
              type: 'upload',
              relationTo: 'media',
              label: 'Flower Accent 2',
            },
            {
              name: 'flowerImage3',
              type: 'upload',
              relationTo: 'media',
              label: 'Flower Accent 3',
            },
            {
              name: 'dayOne',
              type: 'group',
              label: 'Day One Card',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Day 1' },
                },
                { name: 'description', type: 'textarea', label: 'Description' },
                {
                  name: 'memo',
                  type: 'group',
                  label: 'Memo Note',
                  admin: {
                    description: 'Faded archival photo with a caption, layered below the card. Desktop only.',
                  },
                  fields: [
                    { name: 'image', type: 'upload', relationTo: 'media', label: 'Image' },
                    { name: 'text', type: 'textarea', label: 'Caption Text' },
                  ],
                },
              ],
            },
            {
              name: 'dayTwo',
              type: 'group',
              label: 'Day Two Postcard',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Day 2' },
                },
                { name: 'description', type: 'textarea', label: 'Description' },
              ],
            },
            {
              name: 'featurePhoto',
              type: 'group',
              label: 'Feature Photo',
              admin: { description: 'Decorative full-height photo with a ticket overlay, no text.' },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
                { name: 'ticketImage', type: 'upload', relationTo: 'media', label: 'Ticket Overlay' },
              ],
            },
            {
              name: 'dayThree',
              type: 'group',
              label: 'Day Three Card',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
                MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Day 3' },
                },
                { name: 'description', type: 'textarea', label: 'Description' },
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
