import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

export const ImageBanner: Block = {
  slug: 'imageBanner',
  labels: { singular: 'Image Banner', plural: 'Image Banners' },
  imageURL: '/assets/blocks/ImageBanner.png',
  imageAltText: 'Image Banner',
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
              defaultValue: 'default',
              options: [
                { label: 'Default', value: 'default' },
                { label: 'Hero Banner', value: 'hero-banner' },
              ],
              admin: {
                description: 'Hero Banner uses a taller aspect ratio and adds a dark gradient overlay.',
              },
            },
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
        stylingTab,
      ],
    },
  ],
}
