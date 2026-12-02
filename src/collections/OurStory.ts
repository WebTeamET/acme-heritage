import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { autoSlug } from '../fields/slug'

/** Our Story entries each get their own page-builder layout, rendered at /our-story/[slug]. */
export const OurStory: CollectionConfig = {
  slug: 'our-story',
  labels: { singular: 'Our Story Entry', plural: 'Our Story' },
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
    { name: 'name', type: 'text', label: 'Entry name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: { description: 'Unique identifier, e.g. our-story. Leave empty to use the name.' },
    },
    headerStyleField,
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page Sections',
      blocks,
    },
  ],
}
