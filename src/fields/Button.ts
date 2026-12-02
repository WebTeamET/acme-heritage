import type { Field } from 'payload'

/**
 * Reusable button field set: drop into any block/global via `fields: [...Button]` (or wrap in a
 * named group, e.g. `{ name: 'button', type: 'group', fields: Button }`, where more than one
 * button is needed on the same parent).
 */
export const Button: Field[] = [
  {
    name: 'style',
    type: 'select',
    label: 'Button Style',
    defaultValue: 'text',
    options: [
      { label: 'Text', value: 'text' },
      { label: 'Underline', value: 'underline' },
      { label: 'Outline', value: 'outline' },
    ],
  },
  {
    name: 'variant',
    type: 'select',
    label: 'Outline Variant',
    defaultValue: 'filled',
    options: [
      { label: 'White Fill (Header)', value: 'white' },
      { label: 'Filled', value: 'filled' },
    ],
    admin: {
      description: 'Border/text color for the outline style.',
      condition: (_, siblingData) => siblingData?.style === 'outline',
    },
  },
  {
    name: 'enableMobileStyling',
    type: 'checkbox',
    label: 'Different Style on Mobile?',
    defaultValue: false,
    admin: {
      description: 'Show a different button style/variant below the desktop breakpoint.',
    },
  },
  {
    name: 'mobileStyle',
    type: 'select',
    label: 'Mobile Button Style',
    options: [
      { label: 'Text', value: 'text' },
      { label: 'Underline', value: 'underline' },
      { label: 'Outline', value: 'outline' },
    ],
    admin: {
      condition: (_, siblingData) => siblingData?.enableMobileStyling === true,
    },
    // Defaults to the main button's style, so editors only need to override what's actually
    // different on mobile instead of re-picking every field.
    hooks: {
      beforeChange: [({ value, siblingData }) => value ?? siblingData?.style],
    },
  },
  {
    name: 'mobileVariant',
    type: 'select',
    label: 'Mobile Outline Variant',
    // Payload caps identifiers at 63 chars: the drafts table `_journeys_v_blocks_suite_overview_
    // enquire_cta` overflows it. Shortened only where needed so every existing name is unchanged
    // (on SQLite the enum name is not a DB object, so this is schema-neutral either way).
    enumName: ({ tableName }) =>
      `enum_${tableName}_mobile_variant`.length > 63
        ? `enum_${tableName}_mob_var`
        : `enum_${tableName}_mobile_variant`,
    options: [
      { label: 'White Fill (Header)', value: 'white' },
      { label: 'Filled', value: 'filled' },
    ],
    admin: {
      description: 'Border/text color for the mobile outline style.',
      condition: (_, siblingData) =>
        siblingData?.enableMobileStyling === true && siblingData?.mobileStyle === 'outline',
    },
    // Defaults to the main button's variant, same reasoning as mobileStyle above.
    hooks: {
      beforeChange: [({ value, siblingData }) => value ?? siblingData?.variant],
    },
  },
  {
    name: 'label',
    type: 'text',
    required: true,
  },
  {
    name: 'actionType',
    type: 'radio',
    label: 'Action',
    defaultValue: 'link',
    options: [
      { label: 'Link', value: 'link' },
      { label: 'Form', value: 'form' },
    ],
  },
  {
    name: 'linkType',
    type: 'select',
    label: 'Link Type',
    defaultValue: 'url',
    options: [
      { label: 'External URL', value: 'url' },
      { label: 'Internal Page', value: 'reference' },
    ],
    admin: {
      condition: (_, siblingData) => siblingData?.actionType === 'link',
    },
  },
  {
    type: 'row',
    fields: [
      {
        name: 'url',
        type: 'text',
        label: 'URL',
        admin: {
          condition: (_, siblingData) =>
            siblingData?.actionType === 'link' && siblingData?.linkType === 'url',
        },
      },
      {
        name: 'pageReference',
        type: 'relationship',
        relationTo: ['pages'],
        label: 'Page',
        admin: {
          condition: (_, siblingData) =>
            siblingData?.actionType === 'link' && siblingData?.linkType === 'reference',
        },
      },
    ],
  },
  {
    name: 'form',
    type: 'relationship',
    relationTo: 'enquiries',
    label: 'Enquiry Type',
    admin: {
      description: 'Links to that enquiry type\'s /enquire page. Leave empty to link to the /enquire index instead.',
      condition: (_, siblingData) => siblingData?.actionType === 'form',
    },
  },
  {
    name: 'newTab',
    type: 'checkbox',
    label: 'Open in a New Tab?',
    defaultValue: false,
    admin: {
      condition: (_, siblingData) => siblingData?.actionType === 'link',
    },
  },
]

/**
 * Same shape as `Button`, but `label` is not required — for CTA groups that are themselves
 * optional. Mirrors `OptionalNavigationLinks` in ./NavigationLinks.ts, and exists for the same
 * reason: Payload validates a group's fields even when the group is left empty, so `required: false`
 * on the wrapping group is not enough. It also matters at the database level — a required label is
 * emitted as a NOT NULL column, which SQLite cannot ADD to a table that already has rows.
 *
 * A component rendering one of these must guard on the label being present.
 */
export const OptionalButton: Field[] = Button.map((field) =>
  'name' in field && field.name === 'label' ? { ...field, required: false } : field,
)
