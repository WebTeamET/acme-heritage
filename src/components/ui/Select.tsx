import React from 'react'

import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  id: string
  name: string
  label: string
  options: SelectOption[]
  placeholder?: string
  defaultValue?: string
  required?: boolean
  invalid?: boolean
  className?: string
}

export function Select({
  id,
  name,
  label,
  options,
  placeholder,
  defaultValue,
  required,
  invalid,
  className,
}: SelectProps) {
  return (
    <div className={cn('select', className)}>
      <label className={cn('select-label')} htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className={cn('field-required-mark')}>
            {' '}
            *
          </span>
        )}
      </label>

      <div className={cn('select-field-wrap')}>
        <select
          aria-invalid={invalid || undefined}
          className={cn('select-field', invalid && 'select-field-invalid')}
          defaultValue={defaultValue ?? ''}
          id={id}
          name={name}
          required={required}
        >
          <option disabled value="">
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <span aria-hidden="true" className={cn('select-chevron')} />
      </div>

      {invalid && <span className={cn('field-error-text')}>This field is required.</span>}
    </div>
  )
}
