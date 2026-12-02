import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { autoSlug } from '../fields/slug'

/** Events each get their own page-builder layout, rendered at /events/[slug]. */
export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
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
    { name: 'name', type: 'text', label: 'Event name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: { description: 'Unique identifier, e.g. new-year-eve. Leave empty to use the name.' },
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
