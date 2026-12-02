import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/**
 * Journal/story card grid with an optional "load more" CTA. Each card links to a journal entry
 * picked from a dropdown (instead of a hand-typed URL) — reorder cards by dragging them in the array.
 */
export const JournalListing: Block = {
  slug: 'journalListing',
  labels: { singular: 'Journal Listing', plural: 'Journal Listings' },
  imageURL: '/assets/blocks/JournalListing.png',
  imageAltText: 'Journal Listing',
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
                  name: 'journal',
                  type: 'relationship',
                  relationTo: 'journal',
                  label: 'Journal Entry',
                  required: true,
                  admin: {
                    description: 'Which journal entry this card links to.',
                  },
                },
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
                  name: 'newTab',
                  type: 'checkbox',
                  label: 'Open in a New Tab?',
                  defaultValue: false,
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
