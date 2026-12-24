'use client'

import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'

type FieldProps = {
  label: string
  value: string
  max?: number
  required?: boolean
  hint?: string
  className?: string
  onChange(value: string): void
}

export function TextInput({
  label, value, max, required, hint, className, type, onChange,
}: FieldProps & { type?: 'text' | 'date' | 'tel' | 'number' }) {
  return (
    <TextField label={label} required={required} helperText={hint} className={className}>
      <Input
        type={type}
        value={value}
        maxLength={max}
        onChange={(event) => onChange(event.target.value)}
      />
    </TextField>
  )
}

export function LongText({
  label, value, max, required, hint, className, rows = 3, onChange,
}: FieldProps & { rows?: number }) {
  return (
    <TextField label={label} required={required} helperText={hint} className={className}>
      <Textarea
        value={value}
        maxLength={max}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
      />
    </TextField>
  )
}
