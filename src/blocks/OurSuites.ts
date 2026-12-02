import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Suite cards with a year-based rate switcher (e.g. 2026 vs 2027 pricing). */
export const OurSuites: Block = {
  slug: 'ourSuites',
  labels: { singular: 'Our Suites', plural: 'Our Suites' },
  imageURL: '/assets/blocks/OurSuites.png',
  imageAltText: 'Our Suites',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'suites',
              type: 'array',
              label: 'Suites',
              labels: { singular: 'Suite', plural: 'Suites' },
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
                {
                  name: 'name',
                  type: 'text',
                  label: 'Name',
                  required: true,
                  admin: { placeholder: 'e.g. Royal Raven Suite' },
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
                {
                  name: 'rates',
                  type: 'array',
                  label: 'Rates',
                  labels: { singular: 'Rate', plural: 'Rates' },
                  minRows: 1,
                  admin: {
                    description:
                      'One entry per year tab (e.g. 2026, 2027). Every suite should list the same years so the tabs line up.',
                  },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'year',
                          type: 'text',
                          label: 'Year',
                          required: true,
                          admin: { placeholder: 'e.g. 2026' },
                        },
                        {
                          name: 'price',
                          type: 'text',
                          label: 'From Price',
                          required: true,
                          admin: { placeholder: 'e.g. $800' },
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'buttons',
                  type: 'array',
                  label: 'Buttons',
                  labels: { singular: 'Button', plural: 'Buttons' },
                  admin: {
                    description:
                      'Optional. Shown at the bottom of the card. When set, the card itself is no longer clickable — use these buttons instead.',
                  },
                  // Keeps the generated table/enum names under SQLite's 63-char identifier cap —
                  // `suites.buttons` nested three levels deep in the longest collection slugs
                  // (e.g. "experiences") overflows it by a few chars otherwise. See blocks/index.ts.
                  dbName: ({ tableName }) => `${tableName}_btn`,
                  fields: Button,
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
