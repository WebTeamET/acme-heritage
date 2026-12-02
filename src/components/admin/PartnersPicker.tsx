'use client'

import React from 'react'
import { FieldLabel, useField, usePayloadAPI } from '@payloadcms/ui'

type Partner = {
  id?: string
  name?: string
}

type SiteConfigResponse = {
  partners?: Partner[]
}

type PartnersPickerProps = {
  path: string
}

/**
 * Custom admin field for the `partners-logos` block: lets editors pick specific rows out of the
 * `partners` array on the Site Settings global (there's no `relationship` field for global
 * sub-documents, so this fetches the global directly and stores the chosen row ids as JSON).
 */
export function PartnersPicker({ path }: PartnersPickerProps) {
  const { value, setValue } = useField<string[]>({ path })
  const [{ data, isLoading }] = usePayloadAPI('/api/globals/site-config')

  const partners = (data as SiteConfigResponse)?.partners ?? []
  const selected = value ?? []

  const toggle = (id: string) => {
    setValue(selected.includes(id) ? selected.filter((selectedId) => selectedId !== id) : [...selected, id])
  }

  return (
    <div className="field-type">
      <FieldLabel label="Select Partners" />
      {isLoading && <p>Loading partners…</p>}
      {!isLoading && partners.length === 0 && (
        <p>No partners found. Add some under Site Settings → Partners Logo.</p>
      )}
      {!isLoading &&
        partners.map((partner) =>
          partner.id ? (
            <label key={partner.id} style={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
              <input
                type="checkbox"
                checked={selected.includes(partner.id)}
                onChange={() => toggle(partner.id as string)}
              />
              {partner.name}
            </label>
          ) : null,
        )}
    </div>
  )
}
