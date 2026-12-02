import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Table of press mentions: publication, headline, year, type. */
export const PressFeaturedIn: Block = {
  slug: 'pressFeaturedIn',
  labels: { singular: 'Press Featured In', plural: 'Press Featured In' },
  imageURL: '/assets/blocks/PressFeaturedIn.png',
  imageAltText: 'Press featured in',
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
              defaultValue: 'As featured in',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'publicationColumnLabel',
                  type: 'text',
                  label: 'Column 1 Label',
                  required: true,
                  defaultValue: 'Publication',
                },
                {
                  name: 'headlineColumnLabel',
                  type: 'text',
                  label: 'Column 2 Label',
                  required: true,
                  defaultValue: 'Headline',
                },
                {
                  name: 'yearColumnLabel',
                  type: 'text',
                  label: 'Column 3 Label',
                  required: true,
                  defaultValue: 'Year',
                },
                {
                  name: 'typeColumnLabel',
                  type: 'text',
                  label: 'Column 4 Label',
                  required: true,
                  defaultValue: 'Type',
                },
              ],
            },
            {
              name: 'features',
              type: 'array',
              label: 'Press Features',
              labels: { singular: 'Feature', plural: 'Features' },
              minRows: 1,
              fields: [
                {
                  name: 'publication',
                  type: 'text',
                  label: 'Publication',
                  required: true,
                  admin: { placeholder: 'e.g. Travel + Leisure' },
                },
                {
                  name: 'headline',
                  type: 'text',
                  label: 'Headline',
                  required: true,
                },
                {
                  name: 'year',
                  type: 'text',
                  label: 'Year',
                  required: true,
                  admin: { placeholder: 'e.g. 2023' },
                },
                {
                  name: 'type',
                  type: 'text',
                  label: 'Type',
                  required: true,
                  admin: { placeholder: 'e.g. Feature, Award, Profile' },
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
