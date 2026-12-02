import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Table of downloadable press assets: title, description, format, and the file to link. */
export const PressDownloads: Block = {
  slug: 'pressDownloads',
  labels: { singular: 'Press Downloads', plural: 'Press Downloads' },
  imageURL: '/assets/blocks/PressDownloads.png',
  imageAltText: 'Press downloads',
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
              defaultValue: 'Press downloads',
            },
            {
              name: 'downloads',
              type: 'array',
              label: 'Downloads',
              labels: { singular: 'Download', plural: 'Downloads' },
              minRows: 1,
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                  admin: { placeholder: 'e.g. Media Kit 2024' },
                },
                {
                  name: 'description',
                  type: 'text',
                  label: 'Description',
                  required: true,
                },
                {
                  name: 'format',
                  type: 'text',
                  label: 'Format',
                  required: true,
                  admin: { placeholder: 'e.g. ZIP, 48MB' },
                },
                {
                  name: 'updated',
                  type: 'text',
                  label: 'Updated',
                  admin: { placeholder: 'e.g. Jan 2024' },
                },
                {
                  name: 'file',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'File',
                  // required: true,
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
