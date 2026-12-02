import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '../access'
import { autoSlug, slugField } from '../fields/slug'

/** Editor-managed list of categories (Hero, Gallery, Press, Rooms, ...) assignable to Media. */
export const MediaCategories: CollectionConfig = {
  slug: 'media-categories',
  labels: { singular: 'Media Category', plural: 'Media Categories' },
  orderable: true,
  admin: {
    group: 'Collection',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [autoSlug('title')],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    slugField(),
  ],
}
