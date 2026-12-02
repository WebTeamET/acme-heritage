'use client'

import React, { useMemo } from 'react'
import { FieldLabel, useDocumentInfo, usePayloadAPI } from '@payloadcms/ui'

import { buildLabelMap, type RawFormField } from '@/lib/formLabels'

interface SubmissionValue {
  field: string
  value: unknown
}

/**
 * Read-only view of a Form Submission's `submissionData` — one boxed field per answer (label above,
 * value below), matching the look of a normal Payload text field, instead of the default array
 * widget's "Submission Datum 01, 02, ..." rows. Looks up each field's label from the linked Form
 * doc; falls back to the raw field name if that fetch hasn't landed yet or the field was since
 * removed from the form.
 *
 * Reads from `useDocumentInfo().data` (the saved document) rather than the live form-state —
 * `array` fields only keep their row *count* at the form-state path (nested rows live at deeper
 * paths like `submissionData.0.value`), so reading `fields.submissionData?.value` off form state
 * returns nothing useful for a field this shape.
 */
export function SubmissionDataView() {
  const { data } = useDocumentInfo()
  const submissionData = data?.submissionData as SubmissionValue[] | undefined
  const formValue = data?.form as { id?: string | number } | string | number | undefined
  const formId = typeof formValue === 'object' ? formValue?.id : formValue

  const [{ data: formDoc }] = usePayloadAPI(formId ? `/api/forms/${formId}` : '', { initialParams: { depth: 0 } })

  const labelMap = useMemo(() => buildLabelMap((formDoc as { fields?: RawFormField[] })?.fields), [formDoc])

  if (!submissionData?.length) return <p>No submission data.</p>

  return (
    <div>
      {submissionData.map((entry, index) => (
        <div className="field-type" key={`${entry.field}-${index}`} style={{ marginBottom: 'calc(var(--base) / 2)' }}>
          <FieldLabel label={labelMap.get(entry.field) ?? entry.field} />
          <div
            style={{
              background: 'var(--theme-input-bg)',
              border: '1px solid var(--theme-elevation-150)',
              borderRadius: 'var(--style-radius-s, 4px)',
              color: 'var(--theme-elevation-800)',
              minHeight: '20px',
              padding: '10px 14px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {String(entry.value ?? '') || '—'}
          </div>
        </div>
      ))}
    </div>
  )
}
