'use client'

import { useEffect, useMemo, useState } from 'react'
import { sanitizeInput, validateInput, type SecureInputRule } from '@/lib/security'

type SecureInputProps = SecureInputRule & {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function SecureInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  className,
  ...rules
}: SecureInputProps) {
  const [error, setError] = useState<string | null>(null)

  const sanitizedValue = useMemo(() => sanitizeInput(value), [value])

  useEffect(() => {
    if (sanitizedValue !== value) {
      onChange(sanitizedValue)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sanitizedValue])

  function handleBlur() {
    setError(validateInput(sanitizedValue, rules))
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = sanitizeInput(e.target.value)
    onChange(next)
    if (error) setError(validateInput(next, rules))
  }

  return (
    <div className={className ?? 'space-y-2'}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={rules.type ?? 'text'}
        value={sanitizedValue}
        placeholder={placeholder}
        onChange={handleChange}
        onBlur={handleBlur}
        className="h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-kemri-primary focus:ring-4 focus:ring-kemri-primary/20"
      />
      {error ? <div className="text-xs text-[#611d16]">{error}</div> : null}
    </div>
  )
}
