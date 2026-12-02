import type { Block } from 'payload'

export const DateField: Block = {
  slug: 'date-field',
  labels: { singular: 'Date', plural: 'Date fields' },
  fields: [
    { name: 'name', type: 'text', label: 'Field name', required: true },
    { name: 'label', type: 'text', label: 'Label' },
    {
      name: 'role',
      type: 'select',
      label: 'Role',
      defaultValue: 'none',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Arrival', value: 'arrival' },
        { label: 'Departure', value: 'departure' },
      ],
      admin: {
        description:
          'Lets the front-end pair this date with others in the same group, e.g. an arrival/departure range.',
      },
    },
    { name: 'width', type: 'number', label: 'Field Width (percentage)' },
    { name: 'required', type: 'checkbox', label: 'Required', defaultValue: false },
    { name: 'defaultValue', type: 'date', label: 'Default Value' },
  ],
}
