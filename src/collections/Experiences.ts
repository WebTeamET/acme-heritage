import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocksWithoutSuiteOverview } from '../blocks'
import { headerStyleField } from '../fields/headerStyle'
import { autoSlug } from '../fields/slug'

/** Experiences are rendered as the flipping feature cards in the "Not Activities. Experiences." section. */
export const Experiences: CollectionConfig = {
  slug: 'experiences',
  labels: { singular: 'Experience', plural: 'Experiences' },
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
    { name: 'name', type: 'text', label: 'Experience name', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      unique: true,
      index: true,
      admin: {
        description: 'Unique identifier, e.g. morning-ritual. Leave empty to use the name.',
      },
    },
    headerStyleField,
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page Sections',
      blocks: blocksWithoutSuiteOverview,
    },
  ],
}
