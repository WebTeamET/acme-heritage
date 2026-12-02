import type { GlobalConfig } from 'payload'

import { anyone, isAdminOrEditor } from '../access'
import { Button, OptionalButton } from '../fields/Button'
import { NavigationLinks } from '../fields/NavigationLinks'

/**
 * The site header and the full-screen menu it opens. Content is the same regardless of which
 * header style is active — `style` only flags which visual treatment (transparent overlay vs
 * solid background) the front-end should render; it does not change what's editable here.
 */
export const SiteHeader: GlobalConfig = {
  slug: 'site-header',
  label: 'Site Header',
  admin: {
    group: 'Global',
  },
  access: {
    read: anyone,
    update: isAdminOrEditor,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Header',
          fields: [
            // {
            //   name: 'style',
            //   type: 'select',
            //   label: 'Header Style',
            //   required: true,
            //   defaultValue: 'primary',
            //   options: [
            //     { label: 'Primary (solid background)', value: 'primary' },
            //     { label: 'Secondary (transparent overlay)', value: 'secondary' },
            //   ],
            // },
            {
              name: 'navigationLinks',
              type: 'array',
              label: 'Navigation Links',
              fields: [NavigationLinks],
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              fields: Button,
            },
            {
              name: 'secondaryCta',
              type: 'group',
              label: 'Secondary Call to Action',
              fields: OptionalButton,
              admin: {
                description:
                  'Only rendered on a page whose layout ends with an Enquiry Form block — the Coming Soon page, where the design pairs "Book Now" with a "Plan your stay" text link and drops the menu. Leave the Label empty and nothing is added.',
              },
            },
          ],
        },
        {
          label: 'Menu Modal',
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
          ],
        },
      ],
    },
  ],
}
