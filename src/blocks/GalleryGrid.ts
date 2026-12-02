import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/**
 * Filterable photo grid. Editors pick Media Categories, not individual images — every Media
 * item tagged with a selected category shows up automatically. Leave empty to show all Media.
 */
export const GalleryGrid: Block = {
  slug: 'galleryGrid',
  labels: { singular: 'Gallery Grid', plural: 'Gallery Grids' },
  imageURL: '/assets/blocks/GalleryGrid.png',
  imageAltText: 'Gallery grid',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'categories',
              type: 'relationship',
              relationTo: 'media-categories',
              label: 'Categories',
              hasMany: true,
              admin: {
                description:
                  'Every Media item tagged with one of these categories is pulled in automatically. Leave empty to show all Media.',
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
