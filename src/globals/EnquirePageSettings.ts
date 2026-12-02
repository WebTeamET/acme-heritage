import type { GlobalConfig } from 'payload'

import { anyone, isAdminOrEditor } from '../access'

/** Intro copy shown at the top of the `/enquire` index page, above the list of enquiry types. */
export const EnquirePageSettings: GlobalConfig = {
  slug: 'enquire-page-settings',
  label: 'Enquire Page',
  admin: {
    group: 'Global',
  },
  access: {
    read: anyone,
    update: isAdminOrEditor,
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'Enquiry',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      defaultValue: 'What would you like to enquire about?',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      defaultValue:
        'Select an enquiry type to get started. All enquiries are handled personally by our Guest Experience team.',
    },
  ],
}
