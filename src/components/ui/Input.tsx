import React from 'react'

import { cn } from '@/lib/utils'

interface InputProps {
  id: string
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'date'
  placeholder?: string
  defaultValue?: string | number
  required?: boolean
  invalid?: boolean
  errorMessage?: string
  min?: number
  className?: string
  onInput?: React.FormEventHandler<HTMLInputElement>
}

export function Input({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  defaultValue,
  required,
  invalid,
  errorMessage = 'This field is required.',
  min,
  className,
  onInput,
}: InputProps) {
  return (
    <div className={cn('input', className)}>
      <label className={cn('input-label')} htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className={cn('field-required-mark')}>
            {' '}
            *
          </span>
        )}
      </label>

      <input
        aria-invalid={invalid || undefined}
        className={cn('input-field', invalid && 'input-field-invalid')}
        defaultValue={defaultValue}
        id={id}
        min={min}
        name={name}
        onInput={onInput}
        placeholder={placeholder}
        required={required}
        type={type}
      />

      {invalid && <span className={cn('field-error-text')}>{errorMessage}</span>}
    </div>
  )
}
