import Link from 'next/link'
import Image from 'next/image'
import { AuthCard } from '@/components/auth/AuthCard'
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <section className="relative hidden overflow-hidden lg:block">
          <div className="absolute inset-0">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(6,171,221,0.85), rgba(238,154,145,0.75)), url('/loginimg.png')",
              }}
            />
          </div>

          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute -bottom-24 left-16 h-80 w-80 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-[#611d16]/15 blur-2xl" />

          <div className="relative flex h-full flex-col p-10 text-white">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/20 ring-1 ring-white/25">
                <Image src="/kemri-logo.webp" alt="KEMRI Logo" width={28} height={28} />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide">KEMRI DATA PLATFORM</div>
                <div className="text-xs text-white">Research data collection and analytics</div>
              </div>
            </div>

            <div className="mt-6 max-w-sm space-y-2">
              <div className="text-2xl font-semibold tracking-tight">Secure sign-in</div>
              <p className="text-sm text-white">
                Access your authorized workspace to manage surveys, field operations, and insights
                across KEMRI programs.
              </p>
            </div>

            <div className="flex flex-1 items-center justify-center">
              <div className="relative">
                <Image
                  src="/loginimg1.jpg"
                  alt="KEMRI platform preview"
                  width={360}
                  height={260}
                  className="h-[260px] w-[360px] rounded-2xl object-cover shadow-lg"
                />
                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-2xl bg-white/25 blur-sm" />
                <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-white/20 blur-sm" />
              </div>
            </div>

            <div className="text-xs text-white">
              Trusted by field teams. Built for secure access.
              <div className="mt-1">(c) {new Date().getFullYear()} KEMRI. All rights reserved.</div>
            </div>
          </div>
        </section>

        <section className="relative flex items-center justify-center px-4 py-10">
          <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_0%,rgba(6,171,221,0.10),transparent_70%)]" />
          <div className="relative w-full">
            <div className="mx-auto mb-6 flex max-w-md items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-kemri-primary">
                  <Image src="/kemri-logo.webp" alt="KEMRI Logo" width={22} height={22} className="h-[22px] w-[22px]" />
                </span>
                <span>KEMRI DATA PLATFORM</span>
              </Link>
            </div>

            <div className="mx-auto flex max-w-md justify-center">
              <AuthCard title="Welcome Back" subtitle="Login to access your dashboard">
                <LoginForm />
              </AuthCard>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

