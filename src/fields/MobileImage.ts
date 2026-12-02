import type { Condition, Field } from 'payload'

type MobileImageProps = {
  name?: string
  label?: string
  description?: string
  /** Match the desktop field's condition so the pair shows and hides together. */
  condition?: Condition
}

/** Optional mobile counterpart for an image upload; falls back to the desktop image when empty. */
export const MobileImage = ({
  name = 'mobileImage',
  label = 'Mobile Image',
  description = 'Optional. Shown on mobile viewports instead of the image above. Falls back to it when left empty.',
  condition,
}: MobileImageProps = {}): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  label,
  admin: {
    description,
    ...(condition ? { condition } : {}),
  },
})
