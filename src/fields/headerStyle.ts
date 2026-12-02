import type { Field } from 'payload'

/** Header treatment for a page-like document, shared by every collection that renders one. */
export const headerStyleField: Field = {
  name: 'style',
  type: 'select',
  label: 'Header Style',
  required: true,
  defaultValue: 'primary',
  options: [
    { label: 'Primary (solid background)', value: 'primary' },
    { label: 'Secondary (transparent overlay)', value: 'secondary' },
  ],
}
