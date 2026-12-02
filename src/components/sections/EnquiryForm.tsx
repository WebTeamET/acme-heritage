import Image from 'next/image'

import { RenderForm } from '@/components/forms/RenderForm'
import { Container, Heading } from '@/components/ui'
import { resolveMedia, toMediaSrc } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

/**
 * Dark enquiry band: the brand colour with an optional image multiplied over it, then the
 * referenced form's eyebrow, title and fields.
 *
 * `RenderForm` already pairs adjacent half-width fields into rows, so the design's two-column
 * layout comes from the field widths the editor sets in the admin, not from anything here. The
 * dark treatment is CSS only (`.enquiry-form-section` in component.css) — the same form renders
 * on light ground at `/enquire/<slug>` untouched.
 */
export function EnquiryForm({ sectionId, ...block }: BlockProps<'enquiryForm'>) {
  const { form, image } = block

  // An unpopulated relationship (depth 0) or a deleted form leaves nothing to render.
  if (typeof form !== 'object' || !form) return null

  const background = resolveMedia(image)

  return (
    <Section
      autoId={sectionId}
      className={cn('enquiry-form-section bg-brand 992:py-124 relative overflow-hidden py-64')}
      styling={block}
    >
      {background?.url && (
        <Image
          alt=""
          aria-hidden="true"
          className={cn('enquiry-form-bg')}
          fill
          sizes="100vw"
          src={toMediaSrc(background.url)}
        />
      )}

      <Container className={cn('relative')} variant="md">
        <div className={cn('enquiry-form-inner max-w-715 mx-auto')}>
          {form.eyebrow && <p className={cn('enquiry-form-eyebrow')}>{form.eyebrow}</p>}

          {form.title && (
            <Heading className={cn('enquiry-form-title')} color="white" level={2} size={2}>
              {form.title}
            </Heading>
          )}

          <RenderForm className={cn('enquiry-form-fields')} form={form} />
        </div>
      </Container>
    </Section>
  )
}
