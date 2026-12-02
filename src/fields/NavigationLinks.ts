import type { Field } from 'payload'

/**
 * Reusable nav-link field set for header/footer/menu navigation arrays. Mirrors the
 * linkType/url/pageReference/newTab shape used by Button (see ./Button.ts) so editors get a
 * consistent linking pattern across the site, minus the button-specific style/variant fields.
 */
export const NavigationLinks: Field = {
  type: 'group',
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'linkType',
      type: 'select',
      label: 'Link Type',
      required: true,
      defaultValue: 'url',
      options: [
        { label: 'External URL', value: 'url' },
        { label: 'Internal Page', value: 'reference' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'url',
          },
        },
        {
          name: 'pageReference',
          type: 'relationship',
          relationTo: ['pages'],
          label: 'Page',
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'reference',
          },
        },
      ],
    },
    {
      name: 'newTab',
      type: 'checkbox',
      label: 'Open in a New Tab?',
      defaultValue: false,
    },
  ],
}

/**
 * Same shape as `NavigationLinks`, but `label`/`linkType` aren't required — for CTA groups that
 * are themselves optional. A `required: false` on the wrapping group alone doesn't let editors
 * skip it in Payload, since the group's fields are still validated even when the group is empty.
 */
export const OptionalNavigationLinks: Field = {
  type: 'group',
  fields: [
    { name: 'label', type: 'text' },
    {
      name: 'linkType',
      type: 'select',
      label: 'Link Type',
      defaultValue: 'url',
      options: [
        { label: 'External URL', value: 'url' },
        { label: 'Internal Page', value: 'reference' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'url',
          },
        },
        {
          name: 'pageReference',
          type: 'relationship',
          relationTo: ['pages'],
          label: 'Page',
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'reference',
          },
        },
      ],
    },
    {
      name: 'newTab',
      type: 'checkbox',
      label: 'Open in a New Tab?',
      defaultValue: false,
    },
  ],
}
