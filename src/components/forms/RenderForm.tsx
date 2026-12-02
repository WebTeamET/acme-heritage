'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import {
  Button,
  Checkbox,
  CheckboxCard,
  CounterField,
  DatePicker,
  Heading,
  Input,
  Prose,
  Select,
  Stack,
  Textarea,
} from '@/components/ui'
import { COUNTRY_OPTIONS, US_STATE_OPTIONS } from '@/lib/formOptions'
import { cn } from '@/lib/utils'
import { getStoredTracking } from '@/lib/utmTracking'
import type { Form } from '@/payload-types'

type FormFields = NonNullable<Form['fields']>
type FormField = FormFields[number]
type FieldGroupBlock = Extract<FormField, { blockType: 'field-group' }>
type OptionSelectorBlock = Extract<FormField, { blockType: 'option-selector' }>
type CounterGroupBlock = Extract<FormField, { blockType: 'counter-group' }>
type MessageBlock = Extract<FormField, { blockType: 'message' }>
type BasicField = Exclude<FormField, FieldGroupBlock | OptionSelectorBlock | CounterGroupBlock | MessageBlock>

interface RenderFormProps {
  form: Form
  className?: string
}

/** Renders an ISO date string as `YYYY-MM-DD` for the native date input's defaultValue. */
function formatDate(value?: string | null) {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

/** Collects each date-field's initial ISO value, so paired start/end fields can constrain each other from the first render. */
function collectDateDefaults(fields: FormFields): Record<string, string> {
  return Object.fromEntries(
    fields.flatMap((field) => {
      if (field.blockType === 'field-group') return Object.entries(collectDateDefaults(field.fields ?? []))
      if (field.blockType !== 'date-field') return []
      const iso = formatDate(field.defaultValue)
      return iso ? [[field.name, iso]] : []
    }),
  )
}

/** One entry per required-checkable field: a plain field name, or an option-selector's group name (`group: true` — valid once any value with that name is present). */
interface RequiredSpec {
  name: string
  group?: boolean
}

/** One entry per field whose value must match a shape, not just be present. */
interface FormatSpec {
  name: string
  pattern: RegExp
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+]?[0-9()\-\s]{7,20}$/
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/

/** Collects fields whose value needs shape validation (email/phone/time), including those nested in field-groups. Only checked when a value is present — leave required-but-empty handling to `collectRequiredSpecs`. */
function collectFormatSpecs(fields: FormFields): FormatSpec[] {
  return fields.flatMap((field) => {
    if (field.blockType === 'field-group') return collectFormatSpecs(field.fields ?? [])
    if (field.blockType === 'email') return [{ name: field.name, pattern: EMAIL_PATTERN, message: 'Enter a valid email address.' }]
    if (field.blockType === 'phone') return [{ name: field.name, pattern: PHONE_PATTERN, message: 'Enter a valid phone number.' }]
    if (field.blockType === 'time-field') return [{ name: field.name, pattern: TIME_PATTERN, message: 'Enter a valid time as HH:MM.' }]
    return []
  })
}

/** Collects every submittable field name in the form, including those nested in field-groups. */
function collectFieldNames(fields: FormFields): string[] {
  return fields.flatMap((field) => {
    if (field.blockType === 'message') return []
    if (field.blockType === 'option-selector') return [field.name || 'options']
    if (field.blockType === 'counter-group') return (field.counters ?? []).map((counter) => counter.name)
    if (field.blockType === 'field-group') return collectFieldNames(field.fields ?? [])
    return [field.name]
  })
}

/** Collects the required fields (CMS `required` flag) so submission can be blocked until they're filled. */
function collectRequiredSpecs(fields: FormFields): RequiredSpec[] {
  return fields.flatMap((field) => {
    if (field.blockType === 'message' || field.blockType === 'counter-group') return []
    if (field.blockType === 'option-selector') return field.required ? [{ name: field.name || 'options', group: true }] : []
    if (field.blockType === 'field-group') return collectRequiredSpecs(field.fields ?? [])
    return field.required ? [{ name: field.name }] : []
  })
}

/** Reads a field's optional `enableConditional`/`conditionalField`/`conditionalValue` trio (added to every block in src/plugins/formBuilder.ts) without a per-blockType union. */
function getConditional(field: FormField): { field: string; value: string } | null {
  const source = field as unknown as {
    enableConditional?: boolean | null
    conditionalField?: string | null
    conditionalValue?: string | null
  }
  if (!source.enableConditional || !source.conditionalField) return null
  return { field: source.conditionalField, value: source.conditionalValue ?? '' }
}

/** True unless the field declares a condition that the current live form values don't satisfy. */
function isFieldVisible(field: FormField, liveValues: Record<string, string[]>): boolean {
  const conditional = getConditional(field)
  if (!conditional) return true
  return (liveValues[conditional.field] ?? []).includes(conditional.value)
}

/** Drops conditionally-hidden fields (recursing into field-groups) before anything else renders or validates them. */
function filterVisibleFields(fields: FormFields, liveValues: Record<string, string[]>): FormFields {
  return fields
    .filter((field) => isFieldVisible(field, liveValues))
    .map((field) =>
      field.blockType === 'field-group'
        ? { ...field, fields: filterVisibleFields(field.fields ?? [], liveValues) }
        : field,
    ) as FormFields
}

/** Snapshots every submittable field's current value(s) straight off the DOM, keyed by field name. */
function snapshotValues(formEl: HTMLFormElement, names: string[]): Record<string, string[]> {
  const data = new FormData(formEl)
  return Object.fromEntries(names.map((name) => [name, data.getAll(name).map(String)]))
}

interface DateLink {
  min?: string
  max?: string
  onDateChange: (name: string, iso: string) => void
}

function renderBasicField(field: BasicField, invalidFields: Map<string, string>, className?: string, dateLink?: DateLink) {
  const id = field.id ?? field.name
  const key = field.id ?? field.name
  const required = field.required ?? undefined
  const invalid = invalidFields.has(field.name)
  const errorMessage = invalidFields.get(field.name)

  switch (field.blockType) {
    case 'text':
      return (
        <Input
          className={className}
          defaultValue={field.defaultValue ?? undefined}
          errorMessage={errorMessage}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          placeholder={field.placeholder ?? undefined}
          required={required}
        />
      )
    case 'email':
      return (
        <Input
          className={className}
          errorMessage={errorMessage}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          placeholder={field.placeholder ?? undefined}
          required={required}
          type="email"
        />
      )
    case 'phone':
      return (
        <Input
          className={className}
          errorMessage={errorMessage}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          onInput={(event) => {
            const input = event.currentTarget
            input.value = input.value.replace(/[^\d+\-() ]/g, '')
          }}
          placeholder={field.placeholder ?? undefined}
          required={required}
          type="tel"
        />
      )
    case 'number':
      return (
        <Input
          className={className}
          defaultValue={field.defaultValue ?? undefined}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          min={field.min ?? undefined}
          name={field.name}
          placeholder={field.placeholder ?? undefined}
          required={required}
          type="number"
        />
      )
    case 'textarea':
      return (
        <Textarea
          className={className}
          defaultValue={field.defaultValue ?? undefined}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          placeholder={field.placeholder ?? undefined}
          required={required}
        />
      )
    case 'select':
      return (
        <Select
          className={className}
          defaultValue={field.defaultValue ?? undefined}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          options={(field.options ?? []).map((option) => ({ value: option.value, label: option.label }))}
          placeholder={field.placeholder ?? undefined}
          required={required}
        />
      )
    case 'country':
      return (
        <Select
          className={className}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          options={COUNTRY_OPTIONS.map((option) => ({ ...option }))}
          placeholder="Select a country"
          required={required}
        />
      )
    case 'state':
      return (
        <Select
          className={className}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          options={US_STATE_OPTIONS.map((option) => ({ ...option }))}
          placeholder="Select a state"
          required={required}
        />
      )
    case 'date-field':
      return (
        <DatePicker
          className={className}
          defaultValue={formatDate(field.defaultValue)}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          max={dateLink?.max}
          min={dateLink?.min}
          name={field.name}
          onDateChange={(iso) => dateLink?.onDateChange(field.name, iso)}
          required={required}
        />
      )
    case 'time-field':
      return (
        <Input
          className={className}
          id={id}
          invalid={invalid}
          key={key}
          label={field.label ?? field.name}
          name={field.name}
          onInput={(event) => {
            const input = event.currentTarget
            const digits = input.value.replace(/\D/g, '').slice(0, 4)
            let hh = digits.slice(0, 2)
            let mm = digits.slice(2)
            if (hh.length === 2 && Number(hh) > 23) hh = '23'
            if (mm.length === 2 && Number(mm) > 59) mm = '59'
            input.value = digits.length > 2 ? `${hh}:${mm}` : hh
          }}
          placeholder="HH:MM"
          required={required}
        />
      )
    case 'checkbox':
      return (
        <Checkbox
          className={className}
          defaultChecked={field.defaultValue ?? undefined}
          id={id}
          invalid={invalid}
          key={key}
          name={field.name}
          required={required}
          value={field.label ?? field.name}
        >
          <Prose color="brand">{field.label ?? field.name}</Prose>
        </Checkbox>
      )
    case 'counter':
      return (
        <CounterField
          className={className}
          defaultValue={field.defaultValue ?? undefined}
          id={id}
          key={key}
          label={field.label ?? field.name}
          max={field.max ?? undefined}
          min={field.min ?? undefined}
          name={field.name}
          subLabel={field.subLabel ?? undefined}
        />
      )
    default:
      return null
  }
}

/**
 * Renders a run of basic fields, pairing adjacent half-width fields into a row
 * (mirroring the design's `Stack direction="row"` pattern) and rendering
 * checkboxes standalone, full width.
 */
function renderFieldRun(
  fields: BasicField[],
  invalidFields: Map<string, string>,
  opts: { rowClassName?: string; fieldClassName?: string; standaloneClassName?: string },
  dateValues: Record<string, string>,
  onDateChange: (name: string, iso: string) => void,
) {
  const nodes: React.ReactNode[] = []
  let buffer: BasicField[] = []

  const flush = () => {
    if (!buffer.length) return
    if (buffer.length === 1) {
      nodes.push(renderBasicField(buffer[0], invalidFields, opts.standaloneClassName, { onDateChange }))
    } else {
      const isDatePair = buffer.every((f) => f.blockType === 'date-field')
      nodes.push(
        <Stack
          className={opts.rowClassName}
          direction="row"
          gap={14}
          key={`row-${buffer.map((f) => f.id ?? f.name).join('-')}`}
          mobileDirection="col"
          mobileGap={24}
        >
          {buffer.map((field, i) => {
            const sibling = isDatePair ? buffer[1 - i] : undefined
            const dateLink: DateLink = {
              onDateChange,
              min: sibling && i === 1 ? dateValues[sibling.name] : undefined,
              max: sibling && i === 0 ? dateValues[sibling.name] : undefined,
            }
            return (
              <React.Fragment key={field.id ?? field.name}>
                {renderBasicField(field, invalidFields, opts.fieldClassName, dateLink)}
              </React.Fragment>
            )
          })}
        </Stack>,
      )
    }
    buffer = []
  }

  for (const field of fields) {
    if (field.blockType === 'checkbox') {
      flush()
      nodes.push(renderBasicField(field, invalidFields, opts.standaloneClassName))
      continue
    }
    if (field.width === '50') {
      buffer.push(field)
      if (buffer.length === 2) flush()
      continue
    }
    flush()
    nodes.push(renderBasicField(field, invalidFields, opts.standaloneClassName, { onDateChange }))
  }
  flush()

  return nodes
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function renderOptionSelector(block: OptionSelectorBlock, invalidFields: Map<string, string>) {
  const name = block.name || 'options'
  const invalid = invalidFields.has(name)
  return (
    <div className={cn('checkbox-options-box')} key={block.id ?? name}>
      <Stack className={cn('checkbox-options-intro')} direction="col" gap={11} mobileGap={4}>
        <Heading className={cn('checkbox-options-heading')} color="brand" level={2} size={4} uppercase={false}>
          {block.label}
          {block.required && (
            <span aria-hidden="true" className={cn('field-required-mark')}>
              {' '}
              *
            </span>
          )}
        </Heading>

        {block.helperText && (
          <Prose className={cn('checkbox-options-subtext')} color="brand">
            {block.helperText}
          </Prose>
        )}
      </Stack>

      <Stack
        as="fieldset"
        className={cn('checkbox-options-list', invalid && 'checkbox-options-list-invalid')}
        direction="col"
        gap={24}
        mobileGap={12}
      >
        <legend className={cn('sr-only')}>{block.label}</legend>

        {block.options.map((option) => {
          const description =
            option.description || option.features?.map((feature) => feature.value).join(' · ')
          return (
            <CheckboxCard
              description={description}
              id={`${name}-${option.id ?? slugify(option.title)}`}
              key={option.id ?? option.title}
              name={name}
              title={option.title}
              type={block.singleChoice ? 'radio' : 'checkbox'}
            />
          )
        })}
      </Stack>

      {invalid && (
        <span className={cn('field-error-text')}>
          {block.singleChoice ? 'Select an option.' : 'Select at least one option.'}
        </span>
      )}
    </div>
  )
}

function renderCounterGroup(block: CounterGroupBlock) {
  return (
    <div className={cn('counter-options-box')} key={block.id ?? block.label}>
      <Stack className={cn('counter-options-intro')} direction="col" gap={11} mobileGap={4}>
        <Heading className={cn('counter-options-heading')} color="brand" level={2} size={4} uppercase={false}>
          {block.label}
        </Heading>
      </Stack>

      <div className={cn('counter-options-list')}>
        {(block.counters ?? []).map((counter) => (
          <CounterField
            defaultValue={counter.defaultValue ?? undefined}
            id={counter.id ?? counter.name}
            key={counter.id ?? counter.name}
            label={counter.label}
            max={counter.max ?? undefined}
            min={counter.min ?? undefined}
            name={counter.name}
            subLabel={counter.subLabel ?? undefined}
          />
        ))}
      </div>
    </div>
  )
}

function renderFieldGroup(
  block: FieldGroupBlock,
  invalidFields: Map<string, string>,
  dateValues: Record<string, string>,
  onDateChange: (name: string, iso: string) => void,
) {
  const runOpts = {
    rowClassName: 'enquire-middle-fields-row mt-41 max-992:mt-24',
    fieldClassName: 'enquire-middle-fields-field',
    standaloneClassName: 'mt-20 max-992:mt-24',
  }

  const nodes: React.ReactNode[] = []
  let run: BasicField[] = []
  const flush = () => {
    if (!run.length) return
    nodes.push(...renderFieldRun(run, invalidFields, runOpts, dateValues, onDateChange))
    run = []
  }

  ;(block.fields ?? []).forEach((field, index) => {
    if (field.blockType === 'message') {
      flush()
      if (field.message) {
        nodes.push(
          <RichText className={cn('prose', 'mt-20 max-992:mt-24')} data={field.message as never} key={field.id ?? `${block.id ?? block.title}-message-${index}`} />,
        )
      }
      return
    }
    if (field.blockType === 'option-selector') {
      flush()
      return
    }
    run.push(field as BasicField)
  })
  flush()

  return (
    <div className={cn('enquire-middle-fields-box')} key={block.id ?? block.title}>
      <Heading color="brand" level={2} size={4} uppercase={false}>
        {block.title}
      </Heading>

      {nodes}
    </div>
  )
}

function renderContactDetailsRun(
  fields: BasicField[],
  invalidFields: Map<string, string>,
  key: string,
  dateValues: Record<string, string>,
  onDateChange: (name: string, iso: string) => void,
) {
  return (
    <div className={cn('contact-details-box')} key={key}>
      <div className={cn('contact-details-fields mt-40 max-992:mt-24')}>
        <Stack direction="col" gap={24} mobileGap={24}>
          {renderFieldRun(
            fields,
            invalidFields,
            {
              fieldClassName: 'contact-details-field',
            },
            dateValues,
            onDateChange,
          )}
        </Stack>
      </div>
    </div>
  )
}

export function RenderForm({ form, className }: RenderFormProps) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'invalid' | 'error'>('idle')
  const [invalidFields, setInvalidFields] = useState<Map<string, string>>(new Map())

  const fields = useMemo(() => form.fields ?? [], [form.fields])
  const allFieldNames = useMemo(() => collectFieldNames(fields), [fields])

  // Live snapshot of every field's current value(s), used only to evaluate `enableConditional`
  // fields — the form itself stays uncontrolled and is read via FormData on submit.
  const [liveValues, setLiveValues] = useState<Record<string, string[]>>({})
  useEffect(() => {
    if (formRef.current) setLiveValues(snapshotValues(formRef.current, allFieldNames))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const visibleFields = useMemo(() => filterVisibleFields(fields, liveValues), [fields, liveValues])
  const fieldNames = collectFieldNames(visibleFields)
  const requiredSpecs = collectRequiredSpecs(visibleFields)
  const formatSpecs = collectFormatSpecs(visibleFields)

  const [dateValues, setDateValues] = useState<Record<string, string>>(() => collectDateDefaults(fields))
  const onDateChange = (name: string, iso: string) => setDateValues((prev) => ({ ...prev, [name]: iso }))

  /** Blank out a field's invalid flag as soon as the visitor edits it, and refresh the conditional-visibility snapshot. */
  function onFieldChange(event: React.ChangeEvent<HTMLFormElement>) {
    if (formRef.current) setLiveValues(snapshotValues(formRef.current, allFieldNames))

    const name = event.target.name
    if (!name || !invalidFields.has(name)) return
    setInvalidFields((prev) => {
      const next = new Map(prev)
      next.delete(name)
      return next
    })
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!formRef.current) return

    const data = new FormData(formRef.current)

    const errors = new Map<string, string>()

    for (const spec of requiredSpecs) {
      if (data.getAll(spec.name).every((value) => value === '')) {
        errors.set(spec.name, 'This field is required.')
      }
    }

    for (const spec of formatSpecs) {
      const value = data.get(spec.name)
      if (typeof value === 'string' && value !== '' && !spec.pattern.test(value)) {
        errors.set(spec.name, spec.message)
      }
    }

    if (errors.size) {
      setInvalidFields(errors)
      setStatus('invalid')
      const firstInvalidName = errors.keys().next().value
      const firstInvalid = formRef.current.querySelector<HTMLElement>(`[name="${firstInvalidName}"]`)
      firstInvalid?.focus()
      return
    }

    const submissionData = fieldNames.map((name) => {
      const values = data.getAll(name).filter((value) => value !== '')
      return { field: name, value: values.length > 1 ? values.join(', ') : (values[0] ?? '') }
    })
    const trackingData = Object.entries(getStoredTracking()).map(([field, value]) => ({ field, value }))

    setStatus('submitting')

    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form.id, submissionData: [...submissionData, ...trackingData] }),
      })

      if (!res.ok) throw new Error('Submission failed')

      router.push('/thank-you/')
    } catch {
      setStatus('error')
    }
  }

  let run: BasicField[] = []
  const sections: React.ReactNode[] = []

  const flushRun = (index: number) => {
    if (!run.length) return
    sections.push(renderContactDetailsRun(run, invalidFields, `fields-${index}`, dateValues, onDateChange))
    run = []
  }

  visibleFields.forEach((field, index) => {
    if (field.blockType === 'option-selector') {
      flushRun(index)
      sections.push(renderOptionSelector(field, invalidFields))
      return
    }
    if (field.blockType === 'counter-group') {
      flushRun(index)
      sections.push(renderCounterGroup(field))
      return
    }
    if (field.blockType === 'field-group') {
      flushRun(index)
      sections.push(renderFieldGroup(field, invalidFields, dateValues, onDateChange))
      return
    }
    if (field.blockType === 'message') {
      flushRun(index)
      if (field.message) {
        sections.push(<RichText className={cn('prose')} data={field.message as never} key={field.id ?? `message-${index}`} />)
      }
      return
    }
    run.push(field)
  })
  flushRun(fields.length)

  return (
    <form className={cn(className)} noValidate onChange={onFieldChange} onSubmit={onSubmit} ref={formRef}>
      <Stack direction="col" gap={64} mobileGap={64}>
        {sections}

        <Button aria-label={form.submitButtonLabel || 'Submit enquiry'} className="w-fit" disabled={status === 'submitting'} type="submit">
          {status === 'submitting' ? 'Sending…' : form.submitButtonLabel || 'Submit Enquiry'}
        </Button>

        {status === 'invalid' && <Prose color="brand">Please fill in the required fields highlighted above.</Prose>}
        {status === 'error' && <Prose color="brand">Something went wrong. Please try again.</Prose>}
      </Stack>
    </form>
  )
}
