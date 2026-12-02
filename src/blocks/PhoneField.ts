import type { Block } from 'payload'

export const PhoneField: Block = {
  slug: 'phone',
  labels: { singular: 'Phone', plural: 'Phone fields' },
  fields: [
    { name: 'name', type: 'text', label: 'Field name', required: true },
    { name: 'label', type: 'text', label: 'Label' },
    { name: 'width', type: 'number', label: 'Field Width (percentage)' },
    { name: 'required', type: 'checkbox', label: 'Required' },
  ],
}
