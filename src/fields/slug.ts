import type { CollectionBeforeValidateHook, Field } from 'payload'

/** Normalise to a URL-safe slug; `/` is kept as-is so a landing page can use it. */
export function formatSlug(value: string): string {
  const trimmed = value.trim()

  if (trimmed === '/') return trimmed

  return trimmed
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Fills an empty slug from `source`, then normalises whatever value ends up there. */
export const autoSlug =
  (source = 'title'): CollectionBeforeValidateHook =>
  ({ data }) => {
    if (!data) return data

    if (!data.slug && typeof data[source] === 'string') {
      data.slug = data[source]
    }

    if (typeof data.slug === 'string') {
      data.slug = formatSlug(data.slug)
    }

    return data
  }

/** Slug field that auto-generates from the title when the editor leaves it empty. */
export const slugField = (overrides: Partial<Field> = {}): Field =>
  ({
    name: 'slug',
    type: 'text',
    unique: true,
    index: true,
    admin: {
      description: 'URL path segment, e.g. "about" → /about. Leave empty to use the title.',
    },
    ...overrides,
  }) as Field
