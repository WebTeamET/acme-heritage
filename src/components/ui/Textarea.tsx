import React from 'react'

import { cn } from '@/lib/utils'

interface TextareaProps {
  id: string
  name: string
  label: string
  placeholder?: string
  defaultValue?: string
  required?: boolean
  invalid?: boolean
  className?: string
}

export function Textarea({
  id,
  name,
  label,
  placeholder,
  defaultValue,
  required,
  invalid,
  className,
}: TextareaProps) {
  return (
    <div className={cn('textarea', className)}>
      <label className={cn('textarea-label')} htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className={cn('field-required-mark')}>
            {' '}
            *
          </span>
        )}
      </label>

      <textarea
        aria-invalid={invalid || undefined}
        className={cn('textarea-field', invalid && 'textarea-field-invalid')}
        defaultValue={defaultValue}
        id={id}
        name={name}
        placeholder={placeholder}
        required={required}
      />

      {invalid && <span className={cn('field-error-text')}>This field is required.</span>}
    </div>
  )
}
