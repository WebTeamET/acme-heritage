import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/**
 * A guest testimonial: quote + attribution over a background photo. The note-paper texture
 * behind the quote text is a fixed front-end design asset, not editor content — left out here
 * deliberately (see discussion before implementing).
 */
export const TestimonialCard: Block = {
  slug: 'testimonial-card',
  labels: { singular: 'Testimonial Card', plural: 'Testimonial Cards' },
  imageURL: '/assets/blocks/TestimonialCard.png',
  imageAltText: 'Testimonial Card',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'quote',
              type: 'textarea',
              label: 'Testimonial Quote',
              required: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'authorName',
                  type: 'text',
                  label: 'Author Name',
                  required: true,
                },
                {
                  name: 'authorLocation',
                  type: 'text',
                  label: 'Author Location',
                  admin: { placeholder: 'e.g. New York' },
                },
                {
                  name: 'authorDate',
                  type: 'text',
                  label: 'Date',
                  admin: { placeholder: 'e.g. April 2025' },
                },
              ],
            },
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              required: true,
            },
            MobileImage({ name: 'backgroundImageMobile', label: 'Mobile Background Image' }),
          ],
        },
        stylingTab,
      ],
    },
  ],
}
