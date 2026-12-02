import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Journal/story card grid with an optional "load more" CTA. */
export const Stories: Block = {
  slug: 'stories',
  labels: { singular: 'Stories', plural: 'Stories' },
  imageURL: '/assets/blocks/Stories.png',
  imageAltText: 'Stories',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'stories',
              type: 'array',
              label: 'Stories',
              labels: { singular: 'Story', plural: 'Stories' },
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'category',
                      type: 'text',
                      label: 'Category',
                      required: true,
                      admin: { placeholder: 'e.g. Wellness' },
                    },
                    {
                      name: 'date',
                      type: 'text',
                      label: 'Date',
                      required: true,
                      admin: { placeholder: 'e.g. Oct 2023' },
                    },
                  ],
                },
                {
                  name: 'link',
                  type: 'group',
                  label: 'Card Link',
                  admin: {
                    description: 'Where the card goes when clicked. Leave empty for a non-clickable card.',
                  },
                  fields: [
                    {
                      name: 'linkType',
                      type: 'select',
                      label: 'Link Type',
                      defaultValue: 'url',
                      options: [
                        { label: 'External URL', value: 'url' },
                        { label: 'Internal Page', value: 'reference' },
                      ],
                    },
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'url',
                          type: 'text',
                          label: 'URL',
                          admin: {
                            condition: (_, siblingData) => siblingData?.linkType === 'url',
                          },
                        },
                        {
                          name: 'pageReference',
                          type: 'relationship',
                          relationTo: ['pages'],
                          label: 'Page',
                          admin: {
                            condition: (_, siblingData) => siblingData?.linkType === 'reference',
                          },
                        },
                      ],
                    },
                    {
                      name: 'newTab',
                      type: 'checkbox',
                      label: 'Open in a New Tab?',
                      defaultValue: false,
                    },
                  ],
                },
              ],
            },
            {
              name: 'showCta',
              type: 'checkbox',
              label: 'Show "Load More" Button',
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
          ],
        },
        stylingTab,
      ],
    },
  ],
}
