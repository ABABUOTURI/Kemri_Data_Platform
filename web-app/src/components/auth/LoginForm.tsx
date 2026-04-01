'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { DEMO_USERS, findDemoUserByWorkId } from '@/lib/auth/demo'
import { roleHomePath } from '@/lib/auth/roles'
import { writeSession } from '@/lib/auth/session'
import { supabaseClient } from '@/lib/supabase/client'
import { emitAlert } from '@/lib/alerts'

// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type LoginResult =
  | { ok: true; role: 'admin' | 'supervisor' | 'data-analyst' | 'field_staff'; workId: string; displayName?: string }
  | { ok: false; message: string }

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? 'h-4 w-4 animate-spin'}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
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

async function demoLogin(workId: string, password: string): Promise<LoginResult> {
  const user = findDemoUserByWorkId(workId)
  if (!user) return { ok: false, message: 'Invalid Work ID or password.' }
  if (password !== user.password) return { ok: false, message: 'Invalid Work ID or password.' }
  return { ok: true, role: user.role, workId: user.workId, displayName: user.displayName }
}

async function supabaseLogin(workId: string, password: string): Promise<LoginResult> {
  if (!supabaseClient) return { ok: false, message: 'Authentication is not configured.' }

  const normalizedWorkId = workId.trim().toUpperCase()
  const { data: email, error: userLookupError } = await supabaseClient.rpc(
    'lookup_user_email_by_work_id',
    { p_work_id: normalizedWorkId }
  )

  if (userLookupError || !email) {
    if (userLookupError?.message?.includes('RATE_LIMIT_EXCEEDED')) {
      return { ok: false, message: 'Too many attempts. Please wait and try again.' }
    }
    if (supabaseClient) {
      await supabaseClient.rpc('record_login_attempt', {
        p_work_id: normalizedWorkId,
        p_success: false,
        p_reason: 'work_id_not_found',
      })
    }
    return { ok: false, message: 'Work ID not found. Please contact your Admin.' }
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.user) {
    if (supabaseClient) {
      await supabaseClient.rpc('record_login_attempt', {
        p_work_id: normalizedWorkId,
        p_success: false,
        p_reason: 'invalid_credentials',
      })
    }
    return { ok: false, message: 'Invalid Work ID or password.' }
  }

  const role =
    (data.user.user_metadata?.role as
      | 'admin'
      | 'supervisor'
      | 'data-analyst'
      | 'field_staff'
      | undefined) ??
    demo?.role ??
    'data-analyst'

  const { data: authedProfile } = await supabaseClient
    .from('users')
    .select('full_name, department_id, email, work_id')
    .eq('id', data.user.id)
    .maybeSingle()

  const profileToUse = authedProfile

  let departmentName: string | undefined
  if (profileToUse?.department_id) {
    const { data: dept } = await supabaseClient
      .from('departments')
      .select('name')
      .eq('id', profileToUse.department_id)
      .maybeSingle()
    departmentName = dept?.name
  }

  if (typeof window !== 'undefined' && departmentName) {
    localStorage.setItem('kemri-current-department', departmentName)
  }

  return {
    ok: true,
    role,
    workId: normalizedWorkId,
    displayName:
      profileToUse?.full_name ??
      (data.user.user_metadata?.displayName as string | undefined) ??
      undefined,
  }
}

export function LoginForm() {
  const router = useRouter()

  const [workId, setWorkId] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isDemoMode = useMemo(() => true, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const w = workId.trim()
    const p = password

    if (!w || !p) {
      setError('Please enter your Work ID and password.')
      return
    }

    setLoading(true)
    try {
      const result = isDemoMode ? await demoLogin(w, p) : await supabaseLogin(w, p)
      if (!result.ok) {
        setError(result.message)
        emitAlert({
          type: 'error',
          title: 'Login failed',
          message: result.message,
        })
        return
      }

      writeSession(
        { workId: result.workId, role: result.role, displayName: result.displayName },
        rememberMe
      )

      emitAlert({
        type: 'success',
        title: 'Login successful',
        message: `Welcome back, ${result.displayName ?? result.workId}.`,
      })

      router.replace(roleHomePath(result.role))
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="workId" className="text-sm font-medium text-foreground">
            Work ID
          </label>
          <input
            id="workId"
            name="workId"
            type="text"
            autoComplete="username"
            placeholder="Enter your Work ID"
            value={workId}
            onChange={(e) => setWorkId(e.target.value)}
            disabled={loading}
            className="h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-kemri-primary focus:ring-4 focus:ring-kemri-primary/20 disabled:opacity-60"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-foreground">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="h-11 w-full rounded-md border border-border bg-white px-3 pr-12 text-sm text-foreground shadow-sm outline-none transition focus:border-kemri-primary focus:ring-4 focus:ring-kemri-primary/20 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition hover:bg-slate-100 hover:text-foreground disabled:opacity-60"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
              className="h-4 w-4 rounded border-border text-kemri-primary accent-[#06abdd]"
            />
            Remember me
          </label>

          <Link
            href="/auth/forgot-password"
            className="text-sm font-medium text-kemri-primary transition hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {error ? (
          <div className="rounded-md border border-[#e04332]/30 bg-[#e04332]/10 px-3 py-2 text-sm text-[#611d16]">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-kemri-primary px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0594BF] focus:outline-none focus:ring-4 focus:ring-kemri-primary/25 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Spinner className="h-4 w-4 animate-spin" /> : null}
          Login
        </button>
      </form>

      <div className="rounded-lg border border-border bg-slate-50 p-3 text-xs">
        <p className="font-semibold text-foreground">Demo credentials (remove later)</p>
        <div className="mt-2 space-y-2 text-muted-foreground">
          {DEMO_USERS.map((u) => (
            <div key={u.workId} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-foreground">{u.role.toUpperCase()}</div>
                <div className="truncate">
                  Work ID: <span className="font-medium text-foreground">{u.workId}</span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div>
                  Password: <span className="font-medium text-foreground">{u.password}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Only authorized users can access this system.
      </p>
    </div>
  )
}
  if (supabaseClient) {
    await supabaseClient.rpc('record_login_attempt', {
      p_work_id: normalizedWorkId,
      p_success: true,
      p_reason: 'login_success',
    })
  }
