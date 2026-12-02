import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { OptionalNavigationLinks } from '../fields/NavigationLinks'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Parallax photo beside a heading, multi-paragraph description, and a link. */
export const ImageWithContent: Block = {
  slug: 'imageWithContent',
  labels: { singular: 'Image With Content', plural: 'Image With Content' },
  imageURL: '/assets/blocks/ImageWithContent.png',
  imageAltText: 'Image with content',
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
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. about' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
              admin: { description: 'Each line becomes its own paragraph.' },
            },
            {
              name: 'showCta',
              type: 'checkbox',
              label: 'Show Call to Action',
              defaultValue: true,
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showCta),
              },
              fields: Button,
            },
            {
              // Named `altCta`, not `secondaryCta`, purely for identifier length: Payload caps table
              // and enum names at 63 chars, and `enum_experiences_blocks_image_with_content_
              // secondary_cta_link_type` is 66. The editor-facing label is unaffected.
              // (SiteHeader's equivalent keeps the longer name — `site_header` is a short prefix.)
              name: 'altCta',
              type: 'group',
              label: 'Secondary Call to Action',
              fields: [OptionalNavigationLinks],
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showCta),
                description:
                  'Optional second CTA shown as a text link beside the first, e.g. "enquire" next to "Book your stay". Leave the Label empty to show only the first.',
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
