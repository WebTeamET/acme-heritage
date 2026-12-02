'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

interface DatePickerProps {
  id: string
  name: string
  label: string
  defaultValue?: string
  /** ISO (`YYYY-MM-DD`) lower bound — days before it are disabled. */
  min?: string
  /** ISO (`YYYY-MM-DD`) upper bound — days after it are disabled. */
  max?: string
  required?: boolean
  invalid?: boolean
  className?: string
  onDateChange?: (iso: string) => void
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function parseISODate(value?: string) {
  if (!value) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

function toISODate(date: Date) {
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function formatDisplay(date: Date) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  return `${dd} / ${mm} / ${date.getFullYear()}`
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

/** Themed calendar dropdown — no browser-native date UI, no external date library. */
export function DatePicker({
  id,
  name,
  label,
  defaultValue,
  min,
  max,
  required,
  invalid,
  className,
  onDateChange,
}: DatePickerProps) {
  const initial = parseISODate(defaultValue)
  const minDate = parseISODate(min)
  const maxDate = parseISODate(max)
  const [selected, setSelected] = useState<Date | null>(initial)
  const [viewDate, setViewDate] = useState<Date>(initial ?? new Date())
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const displayInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function selectDate(date: Date) {
    setSelected(date)
    setOpen(false)
    onDateChange?.(toISODate(date))

    // Fire a native input event so the field-group's onChange (which clears
    // the invalid state) sees this as a real value change.
    const input = displayInputRef.current
    if (!input) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, formatDisplay(date))
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  function isDisabled(date: Date) {
    if (minDate && date < minDate) return true
    if (maxDate && date > maxDate) return true
    return false
  }

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()

  const cells: (Date | null)[] = [
    ...Array.from({ length: firstWeekday }, (): null => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ]

  return (
    <div className={cn('input', 'date-picker', className)} ref={wrapRef}>
      <label className={cn('input-label')} htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className={cn('field-required-mark')}>
            {' '}
            *
          </span>
        )}
      </label>

      <div className={cn('date-picker-field-wrap')}>
        <input
          aria-invalid={invalid || undefined}
          className={cn('input-field', invalid && 'input-field-invalid')}
          defaultValue={selected ? formatDisplay(selected) : undefined}
          id={id}
          name={name}
          onClick={() => setOpen((v) => !v)}
          placeholder="DD / MM / YYYY"
          readOnly
          ref={displayInputRef}
          required={required}
          type="text"
        />

        <span aria-hidden="true" className={cn('date-picker-icon')} />

        {open && (
          <div className={cn('date-picker-panel')} role="dialog">
            <div className={cn('date-picker-nav')}>
              <button
                aria-label="Previous month"
                className={cn('date-picker-nav-btn', 'date-picker-nav-prev')}
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
                type="button"
              />

              <span className={cn('date-picker-month-label')}>
                {viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>

              <button
                aria-label="Next month"
                className={cn('date-picker-nav-btn', 'date-picker-nav-next')}
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
                type="button"
              />
            </div>

            <div className={cn('date-picker-weekdays')}>
              {WEEKDAYS.map((day) => (
                <span className={cn('date-picker-weekday')} key={day}>
                  {day}
                </span>
              ))}
            </div>

            <div className={cn('date-picker-days')}>
              {cells.map((date, i) =>
                date ? (
                  <button
                    className={cn(
                      'date-picker-day',
                      selected && isSameDay(date, selected) && 'date-picker-day-selected',
                      isSameDay(date, today) && 'date-picker-day-today',
                      isDisabled(date) && 'date-picker-day-disabled',
                    )}
                    disabled={isDisabled(date)}
                    key={toISODate(date)}
                    onClick={() => selectDate(date)}
                    type="button"
                  >
                    {date.getDate()}
                  </button>
                ) : (
                  <span key={`blank-${i}`} />
                ),
              )}
            </div>
          </div>
        )}
      </div>

      {invalid && <span className={cn('field-error-text')}>This field is required.</span>}
    </div>
  )
}
