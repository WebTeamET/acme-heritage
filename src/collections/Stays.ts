import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { MobileImage } from '../fields/MobileImage'
import { autoSlug } from '../fields/slug'

/** Stays are referenced by enquiry forms and rendered as cards by the stayAccomodationCards block. */
export const Stays: CollectionConfig = {
  slug: 'stays',
  labels: { singular: 'Stay', plural: 'Stays' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [autoSlug('name')],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Stay name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: { description: 'Unique identifier, e.g. luxury-suite. Leave empty to use the name.' },
    },
    headerStyleField,
    {
      type: 'tabs',
      tabs: [
        {
          name: 'featureCard',
          label: 'Feature Card',
          description: 'Content used where this stay is rendered elsewhere on the site.',
          fields: [
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              admin: {
                description: 'Used by the Stay Accomodation Cards section (small card crop).',
              },
            },
            MobileImage({
              name: 'backgroundImageMobile',
              label: 'Mobile Background Image',
              description:
                'Optional. Shown on mobile viewports instead of the image above. Falls back to it when left empty. Used by the Stay Accomodation Cards section.',
            }),
            {
              name: 'decorativeImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Decorative Illustration',
              admin: {
                description: 'Used by the Stay Accomodation Cards section.',
              },
            },
            MobileImage({
              name: 'decorativeImageMobile',
              label: 'Mobile Decorative Illustration',
              description:
                'Optional. Shown on mobile viewports instead of the image above. Falls back to it when left empty. Used by the Stay Accomodation Cards section.',
            }),
            {
              name: 'keyFeatures',
              type: 'array',
              label: 'Key Features',
              maxRows: 2,
              admin: {
                description: 'Used by the Stay Accomodation Cards section.',
              },
              fields: [
                {
                  name: 'key',
                  type: 'text',
                  label: 'Key',
                  admin: { placeholder: 'e.g. 94 m²' },
                },
              ],
            },
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Hero Image',
              admin: {
                description: 'Used by the Feature Tabs section (full-bleed scroll-pinned hero).',
              },
            },
            MobileImage({
              name: 'heroImageMobile',
              label: 'Mobile Hero Image',
              description:
                'Optional. Shown on mobile viewports instead of the image above. Falls back to it when left empty. Used by the Feature Tabs section.',
            }),
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
              admin: {
                description: 'Used by the Feature Tabs section.',
              },
            },
            {
              name: 'ctaLabel',
              type: 'text',
              label: 'Call to Action Label',
              admin: {
                description:
                  'Used by the Feature Tabs section. Always links to this stay’s own page — only the label is editable.',
                placeholder: 'e.g. Discover the Suite',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page Sections',
      blocks,
    },
  ],
}
