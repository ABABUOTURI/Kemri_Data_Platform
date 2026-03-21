import * as React from 'react'

type BadgeVariant = 'default' | 'success' | 'warning' | 'destructive' | 'info'

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  destructive: 'bg-rose-100 text-rose-700',
  info: 'bg-sky-100 text-sky-700',
}

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

export const Badge = ({ className = '', variant = 'default', ...props }: BadgeProps) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${variantClasses[variant]} ${className}`}
    {...props}
  />
)
