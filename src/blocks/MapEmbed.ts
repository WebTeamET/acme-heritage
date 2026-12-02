import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Embedded Google Maps iframe. */
export const MapEmbed: Block = {
  slug: 'mapEmbed',
  labels: { singular: 'Map Embed', plural: 'Map Embeds' },
  imageURL: '/assets/blocks/MapEmbed.png',
  imageAltText: 'Map embed',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'embedUrl',
              type: 'text',
              label: 'Google Maps Embed URL',
              required: true,
              admin: {
                description:
                  'Google Maps → Share → Embed a map → copy the src="..." URL from the generated iframe code.',
                placeholder: 'https://www.google.com/maps/embed?pb=...',
              },
            },
            {
              name: 'title',
              type: 'text',
              label: 'Iframe Title',
              required: true,
              admin: { description: 'Accessible title for the map iframe.' },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
