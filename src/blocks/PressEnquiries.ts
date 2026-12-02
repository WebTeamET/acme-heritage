import type { Block } from 'payload'

import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Heading, contact email and a call-to-action link for press enquiries. */
export const PressEnquiries: Block = {
  slug: 'pressEnquiries',
  labels: { singular: 'Press Enquiries', plural: 'Press Enquiries' },
  imageURL: '/assets/blocks/PressEnquiries.png',
  imageAltText: 'Press enquiries',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              defaultValue: 'For all press and media enquiries',
            },
            {
              name: 'contacts',
              type: 'array',
              label: 'Contact Methods',
              fields: [
                {
                  name: 'type',
                  type: 'select',
                  label: 'Type',
                  required: true,
                  defaultValue: 'email',
                  options: [
                    { label: 'Email', value: 'email' },
                    { label: 'Phone', value: 'phone' },
                  ],
                },
                {
                  name: 'value',
                  type: 'text',
                  label: 'Value',
                  required: true,
                  admin: { placeholder: 'e.g. press@example.com or +975 17111496' },
                },
              ],
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              fields: [NavigationLinks],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
