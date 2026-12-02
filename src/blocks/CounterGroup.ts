import type { Block } from 'payload'

export const CounterGroup: Block = {
  slug: 'counter-group',
  labels: { singular: 'Counter group', plural: 'Counter groups' },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Question',
      required: true,
      defaultValue: 'Who is travelling?',
    },
    {
      name: 'counters',
      type: 'array',
      label: 'Counters',
      required: true,
      minRows: 1,
      admin: {
        description: 'Stepper rows shown together under the question, e.g. Adults / Children / Infants.',
      },
      fields: [
        { name: 'name', type: 'text', label: 'Field name', required: true },
        { name: 'label', type: 'text', label: 'Label', required: true },
        { name: 'subLabel', type: 'text', label: 'Sub-label', admin: { description: 'e.g. "Ages 12 and under".' } },
        { name: 'min', type: 'number', label: 'Minimum Value', defaultValue: 0 },
        { name: 'max', type: 'number', label: 'Maximum Value', defaultValue: 99 },
        { name: 'defaultValue', type: 'number', label: 'Default Value', defaultValue: 0 },
      ],
    },
  ],
}
