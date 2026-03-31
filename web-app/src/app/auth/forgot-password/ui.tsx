'use client'

import { useState } from 'react'
import { supabaseClient } from '@/lib/supabase/client'

function Spinner({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'h-4 w-4 animate-spin'} viewBox="0 0 24 24" aria-hidden="true">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z"
      />
    </svg>
  )
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const eaddr = email.trim()
    if (!eaddr) {
      setError('Please enter your work email.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eaddr)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      if (!supabaseClient) {
        setSuccess(
          'Demo mode: password reset email is not sent. Please contact your Admin for access.'
        )
        return
      }

      const { error: resetError } = await supabaseClient.auth.resetPasswordForEmail(eaddr, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      if (resetError) {
        setError('Unable to send reset instructions. Please contact your Admin.')
        return
      }

      setSuccess('If your account exists, password reset instructions have been sent.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@kemri.go.ke"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          className="h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-kemri-primary focus:ring-4 focus:ring-kemri-primary/20 disabled:opacity-60"
        />
      </div>

      {error ? (
        <div className="rounded-md border border-[#e04332]/30 bg-[#e04332]/10 px-3 py-2 text-sm text-[#611d16]">
          {error}
        </div>
      ) : null}

      {success ? (
        <div className="rounded-md border border-kemri-primary/30 bg-kemri-primary/10 px-3 py-2 text-sm text-foreground">
          {success}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-kemri-primary px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0594BF] focus:outline-none focus:ring-4 focus:ring-kemri-primary/25 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <Spinner className="h-4 w-4 animate-spin" /> : null}
        Send reset instructions
      </button>

      <p className="text-center text-xs text-muted-foreground">
        Password resets are managed by Admin. Only authorized users can access this system.
      </p>
    </form>
  )
}

