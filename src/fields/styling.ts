import type { Field, Tab } from 'payload'

/**
 * Reused by any block/collection that opts into the `stylingTab` below. Named per-breakpoint
 * (desktop/mobile) so both sets of overrides can live side by side in one group.
 */
const spacingFields = (prefix: string): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: `${prefix}PaddingTop`,
        type: 'text',
        label: 'Padding Top',
        admin: { placeholder: 'e.g. 24px or 2rem' },
      },
      {
        name: `${prefix}PaddingBottom`,
        type: 'text',
        label: 'Padding Bottom',
        admin: { placeholder: 'e.g. 24px or 2rem' },
      },
    ],
  },
  {
    type: 'row',
    fields: [
      {
        name: `${prefix}MarginTop`,
        type: 'text',
        label: 'Margin Top',
        admin: { placeholder: 'e.g. 24px or 2rem' },
      },
      {
        name: `${prefix}MarginBottom`,
        type: 'text',
        label: 'Margin Bottom',
        admin: { placeholder: 'e.g. 24px or 2rem' },
      },
    ],
  },
]

/**
 * Shared "Style" tab: drop into any block/global's `tabs` array to give editors a custom
 * ID/class escape hatch plus per-breakpoint spacing overrides, without duplicating the fields
 * in every block definition.
 */
export const stylingTab: Tab = {
  label: 'Style',
  fields: [
    {
      name: 'customId',
      type: 'text',
      label: 'Custom ID',
      admin: {
        description: 'Use this to create anchor link targets (e.g. #about-us).',
      },
    },
    {
      name: 'customClass',
      type: 'text',
      label: 'Custom Classes',
    },
    {
      name: 'desktopStyling',
      type: 'group',
      label: 'Desktop Styling',
      fields: spacingFields('desktop'),
    },
    {
      name: 'mobileStyling',
      type: 'group',
      label: 'Mobile Styling',
      fields: spacingFields('mobile'),
    },
  ],
}
