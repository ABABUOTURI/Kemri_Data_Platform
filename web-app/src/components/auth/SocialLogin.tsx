'use client'

import Image from 'next/image'
import { supabaseClient } from '@/lib/supabase/client'

export function SocialLogin({
  disabled,
  onMockGoogleSuccess,
}: {
  disabled?: boolean
  onMockGoogleSuccess: () => Promise<void> | void
}) {
  async function handleGoogle() {
    if (!supabaseClient) {
      await onMockGoogleSuccess()
      return
    }

    await supabaseClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={disabled}
      aria-label="Continue with Google"
      className="inline-flex w-full items-center justify-center rounded-md border border-border bg-white px-4 py-2.5 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Image src="/google.webp" alt="" width={28} height={28} className="h-7 w-7" />
    </button>
  )
}

