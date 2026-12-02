import type { GlobalConfig } from 'payload'

import { anyone, isAdminOrEditor } from '../access'
import { Button } from '../fields/Button'
import { NavigationLinks } from '../fields/NavigationLinks'

export const SiteFooter: GlobalConfig = {
  slug: 'site-footer',
  label: 'Site Footer',
  admin: {
    group: 'Global',
  },
  access: {
    read: anyone,
    update: isAdminOrEditor,
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Decorative Image',
    },
    {
      name: 'tagline',
      type: 'textarea',
      label: 'Tagline',
      admin: {
        placeholder: 'e.g. Begin your journey to Bhutan',
      },
    },
    {
      name: 'primaryLinks',
      type: 'array',
      label: 'Primary Navigation Links',
      fields: [NavigationLinks],
    },
    {
      name: 'secondaryLinks',
      type: 'array',
      label: 'Secondary Navigation Links (e.g. Our Story, Location)',
      fields: [NavigationLinks],
    },
    {
      name: 'tertiaryLinks',
      type: 'array',
      label: 'Tertiary Navigation Links (e.g. Offers, Rates)',
      fields: [NavigationLinks],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call to Action',
      fields: Button,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'enquiryPrefixText',
          type: 'text',
          label: 'Enquiry Prompt — Prefix',
          admin: {
            placeholder: 'Or',
          },
        },
        {
          name: 'enquirySuffixText',
          type: 'text',
          label: 'Enquiry Prompt — Suffix',
          admin: {
            placeholder: "and we'll be in touch shortly",
          },
        },
      ],
    },
    {
      name: 'enquiryLink',
      type: 'group',
      label: 'Enquiry Link (e.g. "send us an enquiry")',
      fields: Button,
    },
    {
      name: 'contactLink',
      type: 'group',
      label: 'Contact Link (e.g. "Contact Us")',
      fields: Button,
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Legal Links (e.g. Privacy Policy, Terms & Conditions)',
      fields: [NavigationLinks],
    },
    {
      name: 'copyright',
      type: 'text',
      label: 'Copyright Notice',
      admin: {
        description: 'Use {{year}} as a placeholder to auto-populate the current year.',
      },
    },
  ],
}
