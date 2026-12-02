import type { Block } from 'payload'

export const OptionSelector: Block = {
  slug: 'option-selector',
  labels: { singular: 'Option selector', plural: 'Option selectors' },
  fields: [
    { name: 'name', type: 'text', label: 'Field name', required: false, defaultValue: 'options' },
    {
      name: 'label',
      type: 'text',
      label: 'Question',
      required: false,
      defaultValue: 'Choose an option',
      admin: {
        description: 'Heading shown above the options, e.g. "Which room are you interested in?"',
      },
    },
    {
      name: 'helperText',
      type: 'text',
      label: 'Helper text',
      defaultValue: 'Select as many as you’d like',
      admin: {
        description: 'Small hint shown under the question, e.g. "Select as many as you’d like".',
      },
    },
    { name: 'required', type: 'checkbox', label: 'Required', defaultValue: true },
    {
      name: 'singleChoice',
      type: 'checkbox',
      label: 'Single choice only',
      defaultValue: false,
      admin: {
        description:
          'Renders the options as radio buttons so only one can be chosen — use for either/or questions like "I know my dates" or a preferred contact method. Left off, visitors may select several. Remember to clear the Helper text if it still says "Select as many as you\u2019d like".',
      },
    },
    {
      name: 'options',
      type: 'array',
      label: 'Options',
      required: true,
      minRows: 1,
      admin: {
        description:
          'Selector options shown to visitors. Order controls display order. Use Description for a single sentence, or add Features rows for a short bullet-style list (e.g. "Private balcony", "Valley views", "From $1165/night").',
      },
      fields: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        {
          name: 'description',
          type: 'text',
          label: 'Description',
          admin: {
            description: 'Single sentence shown under the title. Leave blank if using Features instead.',
          },
        },
        {
          name: 'features',
          type: 'array',
          label: 'Features',
          admin: {
            description: 'Short feature list shown under the title. Leave empty if using Description instead.',
          },
          fields: [{ name: 'value', type: 'text', label: 'Feature', required: true }],
        },
      ],
    },
  ],
}
