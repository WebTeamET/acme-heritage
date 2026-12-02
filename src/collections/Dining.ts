import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { autoSlug } from '../fields/slug'

/** Dining venues each get their own page-builder layout, rendered at /dining/[slug]. */
export const Dining: CollectionConfig = {
  slug: 'dining',
  labels: { singular: 'Dining', plural: 'Dining' },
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
    { name: 'name', type: 'text', label: 'Dining name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: { description: 'Unique identifier, e.g. mountain-terrace. Leave empty to use the name.' },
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
