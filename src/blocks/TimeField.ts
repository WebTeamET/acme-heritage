import type { Block } from 'payload'

export const TimeField: Block = {
  slug: 'time-field',
  labels: { singular: 'Time', plural: 'Time fields' },
  fields: [
    { name: 'name', type: 'text', label: 'Field name', required: true },
    { name: 'label', type: 'text', label: 'Label' },
    { name: 'width', type: 'number', label: 'Field Width (percentage)' },
    { name: 'required', type: 'checkbox', label: 'Required', defaultValue: false },
    {
      name: 'defaultValue',
      type: 'date',
      label: 'Default Value',
      admin: {
        date: { pickerAppearance: 'timeOnly' },
      },
    },
  ],
}
