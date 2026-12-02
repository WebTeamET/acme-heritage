import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Embla-driven room gallery: main slide track with a draggable thumbnail rail on desktop. */
export const ImageSlider: Block = {
  slug: 'imageSlider',
  labels: { singular: 'Image Slider', plural: 'Image Sliders' },
  imageURL: '/assets/blocks/ImageSlider.png',
  imageAltText: 'Image slider',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'images',
              type: 'array',
              label: 'Images',
              labels: { singular: 'Image', plural: 'Images' },
              minRows: 1,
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
