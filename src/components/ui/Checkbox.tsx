import React from 'react'

import { cn } from '@/lib/utils'

interface CheckboxProps {
  id: string
  name?: string
  value?: string
  defaultChecked?: boolean
  required?: boolean
  invalid?: boolean
  className?: string
  children: React.ReactNode
}

/**
 * Standalone labeled checkbox — a native `<input type="checkbox">` (visually
 * hidden but keyboard/screen-reader accessible) paired with a custom visual
 * square. All checked/unchecked states are driven off `:checked` via plain
 * CSS sibling selectors, so no client-side JS is needed for the toggle.
 */
export function Checkbox({ id, name, value, defaultChecked, required, invalid, className, children }: CheckboxProps) {
  return (
    <div className={cn('checkbox', className)}>
      <input
        aria-invalid={invalid || undefined}
        className={cn('checkbox-input')}
        defaultChecked={defaultChecked}
        id={id}
        name={name}
        required={required}
        type="checkbox"
        value={value}
      />

      <label className={cn('checkbox-label', invalid && 'checkbox-label-invalid')} htmlFor={id}>
        <span aria-hidden="true" className={cn('checkbox-box')}>
          <span className={cn('checkbox-box-outline')} />
          <span className={cn('checkbox-box-fill')} />
          <span className={cn('checkbox-box-tick')} />
        </span>

        {children}
      </label>

      {invalid && <span className={cn('field-error-text')}>This field is required.</span>}
    </div>
  )
}
