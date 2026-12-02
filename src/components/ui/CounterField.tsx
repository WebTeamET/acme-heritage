import { Prose } from './Prose'
import { Stack } from './Stack'
import { Stepper } from './Stepper'
import { cn } from '@/lib/utils'

interface CounterFieldProps {
  id: string
  name?: string
  label: string
  subLabel?: string
  min?: number
  max?: number
  defaultValue?: number
  className?: string
}

export function CounterField({ id, name, label, subLabel, min, max, defaultValue, className }: CounterFieldProps) {
  return (
    <Stack
      className={cn('counter-field', subLabel && 'counter-field--with-sub-label', className)}
      direction="row"
      justify="between"
    >
      <Stack className={cn('counter-field-label')} direction="col" gap={2}>
        <Prose className={cn('counter-field-label-text')} color="brand">
          {label}
        </Prose>

        {subLabel && (
          <Prose className={cn('counter-field-sub-label')} color="brand">
            {subLabel}
          </Prose>
        )}
      </Stack>

      <Stepper defaultValue={defaultValue} id={id} max={max} min={min} name={name} />
    </Stack>
  )
}
