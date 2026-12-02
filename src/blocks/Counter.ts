import type { Block } from 'payload'

/** A single stepper field, standalone (unlike CounterGroup, which bundles several under one question). */
export const Counter: Block = {
  slug: 'counter',
  labels: { singular: 'Counter', plural: 'Counters' },
  fields: [
    { name: 'name', type: 'text', label: 'Field name', required: true },
    { name: 'label', type: 'text', label: 'Label', required: true },
    { name: 'subLabel', type: 'text', label: 'Sub-label', admin: { description: 'e.g. "Ages 12 and under".' } },
    { name: 'min', type: 'number', label: 'Minimum Value', defaultValue: 0 },
    { name: 'max', type: 'number', label: 'Maximum Value', defaultValue: 99 },
    { name: 'defaultValue', type: 'number', label: 'Default Value', defaultValue: 0 },
    { name: 'width', type: 'number', label: 'Field Width (percentage)' },
    { name: 'required', type: 'checkbox', label: 'Required', defaultValue: false },
  ],
}
