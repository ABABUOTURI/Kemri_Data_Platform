'use client'

type ToggleSwitchProps = {
  checked: boolean
  onChange: (value: boolean) => void
  disabled?: boolean
}

export function ToggleSwitch({ checked, onChange, disabled }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
        checked ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
      } ${disabled ? 'opacity-60' : ''}`}
      aria-pressed={checked}
      aria-disabled={disabled}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
          checked ? 'translate-x-5' : 'translate-x-1'
        }`}
      />
    </button>
  )
}
