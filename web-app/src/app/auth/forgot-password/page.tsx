import Link from 'next/link'
import Image from 'next/image'
import { AuthCard } from '@/components/auth/AuthCard'
import { ForgotPasswordForm } from './ui'

export default function ForgotPasswordPage() {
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
                <div className="text-xs text-white/80">Secure access for authorized users</div>
              </div>
            </div>

            <div className="flex flex-1 items-center">
              <div className="max-w-md space-y-3">
                <div className="text-3xl font-semibold tracking-tight">Reset access securely</div>
                <p className="text-sm text-white/85">
                  Enter your work email to receive password reset instructions. If you need help,
                  contact your Admin.
                </p>
              </div>
            </div>

            <div className="text-xs text-white/85">
              © {new Date().getFullYear()} KEMRI. All rights reserved.
            </div>
          </div>
        </section>

        <section className="relative flex items-center justify-center px-4 py-10">
          <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_0%,rgba(6,171,221,0.10),transparent_70%)]" />
          <div className="relative w-full">
            <div className="mx-auto mb-6 flex max-w-md items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-kemri-primary">
                  <Image
                    src="/kemri-logo.webp"
                    alt="KEMRI Logo"
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </span>
                <span>KEMRI DATA PLATFORM</span>
              </Link>
            </div>

            <div className="mx-auto flex max-w-md justify-center">
              <AuthCard
                title="Reset your password"
                subtitle="Enter your work email and we’ll send reset instructions."
                footer={
                  <div className="text-center text-sm">
                    <Link
                      href="/auth/login"
                      className="font-medium text-kemri-primary hover:underline"
                    >
                      Back to login
                    </Link>
                  </div>
                }
              >
                <ForgotPasswordForm />
              </AuthCard>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

