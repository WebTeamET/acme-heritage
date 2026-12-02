import type { GlobalConfig } from 'payload'

import { anyone, isAdminOrEditor } from '../access'
import { MobileImage } from '../fields/MobileImage'

/**
 * Site-wide settings consumed by the front-end: brand marks, contact details and social links.
 * Kept as the single source for contact/social data so SiteHeader and SiteFooter don't each carry
 * their own copies — the front-end reads this global wherever that content is needed.
 *
 * Note: slug/domain/brandName defaults live in code (src/config/site.config.ts), not here — this
 * global only holds editor-managed content.
 */
export const SiteConfig: GlobalConfig = {
  slug: 'site-config',
  label: 'Site Settings',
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
          label: 'General',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              label: 'Primary Logo',
              admin: {
                description:
                  'The full logo shown in the expanded header (e.g. at the top of the home page).',
              },
            },
            {
              name: 'logoMark',
              type: 'upload',
              relationTo: 'media',
              label: 'Secondary Logo — Dark',
              admin: {
                description:
                  'Compact mark for light backgrounds (e.g. the header once it goes compact/solid).',
              },
            },
            {
              name: 'logoMarkLight',
              type: 'upload',
              relationTo: 'media',
              label: 'Secondary Logo — White',
              admin: {
                description:
                  'Compact mark for dark backgrounds (e.g. the open menu overlay).',
              },
            },
          ],
        },
        {
          label: 'Contact Information',
          fields: [
            {
              name: 'email',
              type: 'text',
              label: 'Email Address',
            },
            {
              name: 'phone',
              type: 'text',
              label: 'Phone Number',
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'Physical Address',
            },
          ],
        },
        {
          label: 'Social Media',
          fields: [
            {
              name: 'facebook',
              type: 'text',
              label: 'Facebook URL',
            },
            {
              name: 'instagram',
              type: 'text',
              label: 'Instagram URL',
            },
            {
              name: 'linkedin',
              type: 'text',
              label: 'LinkedIn URL',
            },
          ],
        },
        {
          label: '404 Page',
          fields: [
            {
              name: 'notFound',
              type: 'group',
              label: '404 Page',
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Eyebrow',
                  defaultValue: 'Error 404',
                },
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  defaultValue: "We couldn't find that page",
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                  defaultValue: "The page you're looking for has been moved, renamed, or never existed.",
                },
                {
                  name: 'buttonLabel',
                  type: 'text',
                  label: 'Button Label',
                  defaultValue: 'Back to home',
                  admin: { description: 'Button always links to the homepage.' },
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Background Image',
                  admin: { description: 'Falls back to the default flower artwork if left empty.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Thank You Page',
          fields: [
            {
              name: 'thankYou',
              type: 'group',
              label: 'Thank You Page',
              admin: {
                description: 'Shown after a form submits, when that form\'s confirmation is set to redirect to /thank-you.',
              },
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Eyebrow',
                  defaultValue: 'Thank You',
                },
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  defaultValue: 'Your enquiry has been received',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                  defaultValue: "We'll be in touch shortly. In the meantime, feel free to keep exploring Acme Heritage.",
                },
                {
                  name: 'buttonLabel',
                  type: 'text',
                  label: 'Button Label',
                  defaultValue: 'Back to home',
                  admin: { description: 'Button always links to the homepage.' },
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Background Image',
                  admin: { description: 'Falls back to the default flower artwork if left empty.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Partners Logo',
          fields: [
            {
              name: 'partners',
              type: 'array',
              label: 'Partners',
              minRows: 1,
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  label: 'Name',
                  required: true,
                  admin: { placeholder: 'e.g. National Geographic' },
                },
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Logo',
                  required: true,
                },
                MobileImage({ name: 'logoMobile', label: 'Mobile Logo' }),
                {
                  name: 'logoSize',
                  type: 'select',
                  label: 'Logo Size',
                  defaultValue: 'default',
                  options: [
                    { label: 'Default', value: 'default' },
                    { label: 'Large', value: 'large' },
                  ],
                  admin: {
                    description: 'Use Large for square or badge-style logos that look small next to wordmarks.',
                  },
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
