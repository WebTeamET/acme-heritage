/** Mirrors the shape of a Form doc's `fields` blocks array closely enough to read labels back out. */
export interface RawFormField {
  blockType?: string
  name?: string
  label?: string
  fields?: RawFormField[]
  counters?: { name: string; label?: string }[]
}

/** Builds a `field name -> human label` map by walking the Form doc's blocks, including nested field-groups. */
export function buildLabelMap(fields: RawFormField[] | undefined): Map<string, string> {
  const map = new Map<string, string>()
  for (const field of fields ?? []) {
    if (field.blockType === 'message') continue
    if (field.blockType === 'option-selector') {
      map.set(field.name || 'options', field.label || 'Options')
      continue
    }
    if (field.blockType === 'counter-group') {
      for (const counter of field.counters ?? [])
        map.set(counter.name, counter.label || counter.name)
      continue
    }
    if (field.blockType === 'field-group') {
      for (const [name, label] of buildLabelMap(field.fields)) map.set(name, label)
      continue
    }
    if (field.name) map.set(field.name, field.label || field.name)
  }
  return map
}

/** Names of every `email` block in the form, including those nested in field-groups, in form order. */
export function findEmailFieldNames(fields: RawFormField[] | undefined): string[] {
  return (fields ?? []).flatMap((field) => {
    if (field.blockType === 'field-group') return findEmailFieldNames(field.fields)
    return field.blockType === 'email' && field.name ? [field.name] : []
  })
}
