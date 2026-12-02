import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Sticky suite detail section: rows of details/amenities alongside a pinned collage photo. */
export const SuiteOverview: Block = {
  slug: 'suiteOverview',
  labels: { singular: 'Suite Overview', plural: 'Suite Overviews' },
  imageURL: '/assets/blocks/SuiteOverview.png',
  imageAltText: 'Suite overview',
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
              admin: { placeholder: 'e.g. About the Royal Raven Suite' },
            },
            {
              name: 'subtitle',
              type: 'text',
              label: 'Subtitle',
              admin: { placeholder: 'e.g. Perfect for: the considered traveller' },
            },
            {
              name: 'borderImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Border Frame Image',
              required: true,
            },
            MobileImage({ name: 'borderImageMobile', label: 'Mobile Border Frame Image' }),
            {
              name: 'mainImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Main Photo',
              required: true,
            },
            MobileImage({ name: 'mainImageMobile', label: 'Mobile Main Photo' }),
            {
              name: 'rows',
              type: 'array',
              label: 'Rows',
              labels: { singular: 'Row', plural: 'Rows' },
              minRows: 1,
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Label',
                  required: true,
                  admin: { placeholder: 'e.g. Details, Amenities, Includes, Excludes' },
                },
                {
                  name: 'type',
                  type: 'select',
                  label: 'Row Type',
                  required: true,
                  defaultValue: 'list',
                  options: [
                    { label: 'Details (lines + price)', value: 'details' },
                    { label: 'List', value: 'list' },
                  ],
                },
                {
                  name: 'lines',
                  type: 'array',
                  label: 'Lines',
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'details',
                  },
                  fields: [{ name: 'line', type: 'textarea', label: 'Line', required: true }],
                },
                {
                  name: 'priceFrom',
                  type: 'text',
                  label: 'Price From',
                  admin: {
                    placeholder: 'e.g. From $300',
                    condition: (_, siblingData) => siblingData?.type === 'details',
                  },
                },
                {
                  name: 'priceLabel',
                  type: 'text',
                  label: 'Price Label',
                  admin: {
                    placeholder: 'e.g. per person per night',
                    condition: (_, siblingData) => siblingData?.type === 'details',
                  },
                },
                {
                  name: 'items',
                  type: 'array',
                  label: 'Items',
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'list',
                  },
                  fields: [{ name: 'item', type: 'text', label: 'Item', required: true }],
                },
              ],
            },
            {
              name: 'bookCta',
              type: 'group',
              label: 'Book Call to Action',
              admin: { description: 'e.g. "Book this suite".' },
              fields: Button,
            },
            {
              name: 'enquireCta',
              type: 'group',
              label: 'Enquire Call to Action',
              admin: { description: 'e.g. "Enquire".' },
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
