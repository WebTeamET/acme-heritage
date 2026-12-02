import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Grid of contact groups, each with a heading, email, phone and an optional address. */
export const ContactDetails: Block = {
  slug: 'contactDetails',
  labels: { singular: 'Contact Details', plural: 'Contact Details' },
  imageURL: '/assets/blocks/ContactDetails.png',
  imageAltText: 'Contact details',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'groups',
              type: 'array',
              label: 'Contact Groups',
              labels: { singular: 'Group', plural: 'Groups' },
              minRows: 1,
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  required: true,
                  admin: { placeholder: 'e.g. Reservations' },
                },
                {
                  name: 'email',
                  type: 'text',
                  label: 'Email',
                  required: true,
                },
                {
                  name: 'phone',
                  type: 'text',
                  label: 'Phone',
                  required: true,
                  admin: { placeholder: 'e.g. +975 8 271 277' },
                },
                {
                  name: 'address',
                  type: 'array',
                  label: 'Address Lines',
                  fields: [{ name: 'line', type: 'textarea', label: 'Line', required: true }],
                },
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
