import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { autoSlug } from '../fields/slug'

/** Journeys each get their own page-builder layout, rendered at /journeys/[slug]. */
export const Journeys: CollectionConfig = {
  slug: 'journeys',
  labels: { singular: 'Journey', plural: 'Journeys' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', '_status', 'updatedAt'],
  },
  access: {
    // Public reads published only; drafts stay visible to logged-in editors (same as Pages).
    read: ({ req: { user } }) => {
      if (user) return true
      return { _status: { equals: 'published' } }
    },
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
  hooks: {
    beforeValidate: [autoSlug('name')],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Journey name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: { description: 'Unique identifier, e.g. himalayan-trail. Leave empty to use the name.' },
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
