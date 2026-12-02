'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'

interface StepperProps {
  id: string
  name?: string
  min?: number
  max?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
}

export function Stepper({ id, name, min = 0, max = 99, defaultValue = 0, onChange, className }: StepperProps) {
  const [value, setValue] = useState(defaultValue)

  function updateValue(next: number) {
    const clamped = Math.min(max, Math.max(min, next))
    setValue(clamped)
    onChange?.(clamped)
  }

  return (
    <div className={cn('stepper', className)} id={id}>
      {name && <input name={name} type="hidden" value={value} />}

      <button
        aria-label="Decrease"
        className={cn('stepper-button')}
        disabled={value <= min}
        onClick={() => updateValue(value - 1)}
        type="button"
      >
        −
      </button>

      <span aria-live="polite" className={cn('stepper-value', value <= min && 'stepper-value-min')}>
        {value}
      </span>

      <button
        aria-label="Increase"
        className={cn('stepper-button')}
        disabled={value >= max}
        onClick={() => updateValue(value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  )
}
