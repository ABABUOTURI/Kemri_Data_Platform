'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client'
import { roleHomePath, type UserRole } from '@/lib/auth/roles'
import { writeSession } from '@/lib/auth/session'

export default function AuthCallbackPage() {
  const router = useRouter()
  const [message, setMessage] = useState('Signing you in…')

  useEffect(() => {
    let cancelled = false

    async function run() {
      if (!supabaseClient) {
        setMessage('Authentication is not configured.')
        return
      }

      const { data, error } = await supabaseClient.auth.getUser()
      if (cancelled) return

      if (error || !data.user) {
        setMessage('Unable to complete sign-in. Please try again.')
        return
      }

      const role =
        (data.user.user_metadata?.role as UserRole | undefined) ?? ('data-analyst' as const)

      writeSession(
        {
          workId: (data.user.user_metadata?.workId as string | undefined) ?? data.user.email ?? '',
          role,
          displayName: (data.user.user_metadata?.displayName as string | undefined) ?? undefined,
        },
        true
      )

      router.replace(roleHomePath(role))
      router.refresh()
    }

    void run()
    return () => {
      cancelled = true
    }
  }, [router])

  return (
    <main className="min-h-screen bg-background">
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 text-center shadow-sm">
          <div className="mx-auto mb-3 h-10 w-10 animate-pulse rounded-xl bg-kemri-primary/15" />
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
    </main>
  )
}

