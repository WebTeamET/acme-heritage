import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '../access'
import { autoSlug, slugField } from '../fields/slug'

/**
 * One enquiry type (Stay, Dining, Wellness, ...), each pairing a `/enquire/<slug>` detail page
 * with a Form Builder `forms` document. Listed on `/enquire` and linked to from a Button field's
 * `actionType: 'form'` (see src/fields/Button.ts) — leaving that Button's `form` empty links to
 * the `/enquire` index instead of a specific type.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry Type', plural: 'Enquiry Types' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'form', 'updatedAt'],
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
      admin: {
        description: 'Internal name and the heading shown for this row on the /enquire index page, e.g. "Plan Your Stay".',
      },
    },
    slugField({
      admin: {
        description: 'URL path segment under /enquire, e.g. "stay" → /enquire/stay. Leave empty to use the title.',
      },
    }),
    {
      name: 'order',
      type: 'number',
      label: 'Display Order',
      admin: {
        description: 'Lower numbers show first on the /enquire index page. Leave empty to sort last.',
      },
    },
    {
      name: 'showOnEnquirePage',
      type: 'checkbox',
      label: 'Show on /enquire index page',
      defaultValue: true,
      admin: {
        description: 'Untick to hide this enquiry type from the /enquire list without deleting it.',
      },
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Button Text',
      admin: {
        description:
          'CTA label for this row on the /enquire index page, e.g. "Submit Stay Enquiry". Leave empty to fall back to the linked form\'s CTA Label.',
      },
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      admin: {
        description:
          'The form shown on this enquiry type\'s detail page. Its Description field doubles as this row\'s /enquire index-page description — no separate copy here.',
      },
    },
  ],
}
