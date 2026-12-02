import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import type { Block, Field } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '../access'
import { notifyReservations } from '@/lib/formNotification'
import { Counter } from '../blocks/Counter'
import { CounterGroup } from '../blocks/CounterGroup'
import { DateField } from '../blocks/DateField'
import { createFieldGroup } from '../blocks/FieldGroup'
import { OptionSelector } from '../blocks/OptionSelector'
import { PhoneField } from '../blocks/PhoneField'
import { TimeField } from '../blocks/TimeField'

const WIDTH_OPTIONS = [
  { label: 'Full', value: '100' },
  { label: 'Half', value: '50' },
]

// The plugin's default "width" field is a free-typed percentage number. Replace it everywhere
// with a Full/Half select so editors can't enter arbitrary percentages.
function useSelectWidth(field: Field): Field {
  if ('name' in field && field.name === 'width') {
    return {
      name: 'width',
      type: 'select',
      label: 'Field Width',
      defaultValue: '100',
      options: WIDTH_OPTIONS,
    } as Field
  }
  if ('fields' in field && Array.isArray(field.fields)) {
    return { ...field, fields: field.fields.map(useSelectWidth) } as Field
  }
  return field
}

function withSelectWidth(block: Block): Block {
  return { ...block, fields: block.fields.map(useSelectWidth) }
}

// OptionSelector already has its own question/helper-text pair, and Message is rich text —
// everything else gets a plain "description" field so editors can add front-end helper copy
// (e.g. placeholder-style hints) without touching code.
const BLOCKS_WITHOUT_DESCRIPTION = new Set(['option-selector', 'counter-group', 'counter', 'message'])

function withDescription(block: Block): Block {
  if (BLOCKS_WITHOUT_DESCRIPTION.has(block.slug)) return block
  return {
    ...block,
    fields: [
      ...block.fields,
      {
        name: 'description',
        type: 'text',
        label: 'Description',
        admin: {
          description: 'Optional helper text shown under this field on the front-end.',
        },
      },
    ],
  }
}

// Free-text inputs get a placeholder field (e.g. "+975 / +1 / +44..." on a phone number text
// field). Select already ships its own placeholder; checkbox/date/message don't need one.
const BLOCKS_WITH_PLACEHOLDER = new Set(['text', 'email', 'number', 'textarea', 'phone'])

function withPlaceholder(block: Block): Block {
  if (!BLOCKS_WITH_PLACEHOLDER.has(block.slug)) return block
  return {
    ...block,
    fields: [
      ...block.fields,
      {
        name: 'placeholder',
        type: 'text',
        label: 'Placeholder',
        admin: {
          description: 'Example text shown inside the empty field, e.g. "+975 / +1 / +44...".',
        },
      },
    ],
  }
}

function withNumberMin(block: Block): Block {
  if (block.slug !== 'number') return block
  return {
    ...block,
    fields: [
      ...block.fields,
      {
        name: 'min',
        type: 'number',
        label: 'Minimum Value',
        admin: {
          description: 'Lowest value allowed, e.g. 0 for Children/Infants, 1 for Adults.',
        },
      },
    ],
  }
}

// Lets an editor hide a field until another field in the same form matches a given value
// (e.g. "Journey duration" only shows once "Build your own journey" is selected). Evaluated
// entirely on the front-end against live form state — this just stores the condition.
function withConditionalLogic(block: Block): Block {
  return {
    ...block,
    fields: [
      ...block.fields,
      {
        name: 'enableConditional',
        type: 'checkbox',
        label: 'Show Conditionally',
        defaultValue: false,
        admin: {
          description: 'Only show this field when another field has a specific value.',
        },
      },
      {
        name: 'conditionalField',
        type: 'text',
        label: 'Depends On Field Name',
        admin: {
          description: 'The Name of the field this depends on (see that field\'s "Name" setting).',
          condition: (_, siblingData) => Boolean(siblingData?.enableConditional),
        },
      },
      {
        name: 'conditionalValue',
        type: 'text',
        label: 'Required Value',
        admin: {
          description: 'Show this field only when the field above has this value/option selected.',
          condition: (_, siblingData) => Boolean(siblingData?.enableConditional),
        },
      },
    ],
  }
}

export const formBuilder = formBuilderPlugin({
  // Disable the payment field type (no payment provider in the boilerplate); the built-in date
  // field is disabled in favor of our own DateField block below.
  fields: { payment: false, date: false },
  // Drop every per-form email the plugin would build from a Form doc's (now hidden) Emails tab.
  // The one notification per submission comes from notifyReservations instead.
  beforeEmail: () => [],
  // Form *definitions* must be publicly readable — they're rendered as actual forms on public
  // pages (e.g. /enquire/<slug>), and Payload silently drops a relationship to a doc the
  // requesting user can't read down to its raw ID even at depth > 0. Submissions (below) stay
  // staff-only. Admins and editors build/manage forms; only admins may delete.
  formOverrides: {
    admin: {
      group: 'Collection',
    },
    access: {
      read: anyone,
      create: isAdminOrEditor,
      update: isAdminOrEditor,
      delete: isAdmin,
    },
    fields: ({ defaultFields }): Field[] => {
      const title = defaultFields.find((field) => (field as { name?: string }).name === 'title')
      const fields = defaultFields.find(
        (field) => (field as { name?: string }).name === 'fields',
      )
      const submitButtonLabel = defaultFields.find(
        (field) => (field as { name?: string }).name === 'submitButtonLabel',
      )

      // The Emails tab is hidden: notifications are owned by code (notifyReservations, below), not
      // configured per form. The field stays in the schema so no migration is needed and any
      // values saved before the switch are kept, but they are never sent (see `beforeEmail`).
      const remainingFields = defaultFields
        .filter((field) => ![title, fields, submitButtonLabel].includes(field))
        .map((field) =>
          'name' in field && field.name === 'emails'
            ? ({ ...field, admin: { ...field.admin, hidden: true } } as Field)
            : field,
        )

      let fieldsBlock: Field | undefined
      if (fields && fields.type === 'blocks') {
        const baseBlocks = [...fields.blocks, DateField, TimeField, OptionSelector, PhoneField, CounterGroup, Counter]
          .map(withSelectWidth)
          .map(withDescription)
          .map(withPlaceholder)
          .map(withNumberMin)
          .map(withConditionalLogic)
        const fieldGroup = createFieldGroup(baseBlocks)
        fieldsBlock = { ...fields, blocks: [...baseBlocks, fieldGroup] }
      }

      return [
        { name: 'eyebrow', type: 'text', label: 'Eyebrow' },
        ...(title ? [{ ...title, type: 'textarea' } as Field] : []),
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          admin: { description: 'Text displayed below the form title.' },
        },
        ...(fieldsBlock ? [fieldsBlock] : []),
        ...(submitButtonLabel
          ? [
              {
                ...submitButtonLabel,
                label: 'CTA Label',
                defaultValue: 'Submit Enquiry',
                admin: {
                  ...(submitButtonLabel as { admin?: Record<string, unknown> }).admin,
                  description:
                    'Text shown on the submit button. Defaults to "Submit Enquiry" if left blank.',
                },
                hooks: {
                  beforeChange: [({ value }) => (value ? value : 'Submit Enquiry')],
                },
              } as Field,
            ]
          : []),
        ...remainingFields,
      ]
    },
  },
  // Submissions: `create` MUST stay public — the public front-end posts form submissions
  // unauthenticated, so locking create would 403 every submission. Only staff read them; only
  // admins update/delete.
  formSubmissionOverrides: {
    admin: {
      group: 'Collection',
      defaultColumns: ['form', 'createdAt'],
    },
    access: {
      read: isAdminOrEditor,
      create: anyone,
      update: isAdmin,
      delete: isAdmin,
    },
    hooks: {
      afterChange: [notifyReservations],
    },
    // Swap the plugin's default "Submission Datum 01, 02, ..." array widget for a clean,
    // read-only field-per-row list (SubmissionDataView resolves labels from the linked Form doc).
    // The raw array field stays in the schema (submissions still save/export normally) but is
    // hidden from the edit view — this is a display-only collection, nobody hand-edits answers.
    fields: ({ defaultFields }): Field[] => {
      return defaultFields
        .map((field) => {
          if ('name' in field && field.name === 'submissionData') {
            return { ...field, admin: { ...field.admin, hidden: true } } as Field
          }
          return field
        })
        .concat({
          name: 'submissionDataView',
          type: 'ui',
          admin: {
            components: { Field: '/components/admin/SubmissionDataView#SubmissionDataView' },
          },
        } as Field)
    },
  },
})
