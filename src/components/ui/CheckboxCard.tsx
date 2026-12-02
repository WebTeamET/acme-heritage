import { Heading } from './Heading'
import { Prose } from './Prose'
import { Stack } from './Stack'
import { cn } from '@/lib/utils'

interface CheckboxCardProps {
  id: string
  name?: string
  /**
   * `radio` makes the group single-choice: same `name`, so the browser enforces one selection.
   * Defaults to `checkbox` so every existing caller keeps multi-select behaviour.
   */
  type?: 'checkbox' | 'radio'
  title: string
  description?: string
  defaultChecked?: boolean
  className?: string
}

/**
 * Bordered, labeled checkbox card — title + optional description next to a
 * custom visual square. Checked/unchecked/focus states are driven off
 * `:checked`/`:focus-visible` via plain CSS sibling selectors, so no
 * client-side JS is needed for the toggle.
 *
 * Set `type="radio"` for a single-choice group. The visual is unchanged (the same masked square),
 * so a caller wanting a round control restyles it — see `.enquiry-form-section` in component.css.
 */
export function CheckboxCard({
  id,
  name,
  type = 'checkbox',
  title,
  description,
  defaultChecked,
  className,
}: CheckboxCardProps) {
  return (
    <div className={cn('checkbox-card', className)}>
      <input
        className={cn('checkbox-card-input')}
        defaultChecked={defaultChecked}
        id={id}
        name={name}
        type={type}
        value={title}
      />

      <label className={cn('checkbox-card-label')} htmlFor={id}>
        <span aria-hidden="true" className={cn('checkbox-card-checkbox')}>
          <span className={cn('checkbox-card-checkbox-outline')} />
          <span className={cn('checkbox-card-checkbox-fill')} />
          <span className={cn('checkbox-card-checkbox-tick')} />
        </span>

        <Stack className={cn('checkbox-card-content')} direction="col" gap={9} mobileGap={4}>
          <Heading className={cn('checkbox-card-title capitalize')} color="brand" level={3} size={4} uppercase={false}>
            {title}
          </Heading>

          {description && (
            <Prose className={cn('checkbox-card-description')} color="brand">
              {description}
            </Prose>
          )}
        </Stack>
      </label>
    </div>
  )
}
