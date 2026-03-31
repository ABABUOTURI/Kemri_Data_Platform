import Link from 'next/link'
import Image from 'next/image'
import { AuthCard } from '@/components/auth/AuthCard'
import { LoginForm } from '@/components/auth/LoginForm'

function BrandIllustration() {
  return (
    <svg viewBox="0 0 640 480" aria-hidden="true" className="h-[260px] w-[340px] drop-shadow-sm">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06131A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#06131A" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <rect x="60" y="70" width="520" height="340" rx="26" fill="url(#bg)" />
      <rect x="92" y="110" width="250" height="22" rx="11" fill="#e5e7eb" />
      <rect x="92" y="145" width="320" height="16" rx="8" fill="#e5e7eb" />
      <rect x="92" y="170" width="290" height="16" rx="8" fill="#e5e7eb" />

      <circle cx="470" cy="182" r="64" fill="#06abdd" opacity="0.22" />
      <circle cx="496" cy="214" r="48" fill="#ee9a91" opacity="0.22" />

      <path
        d="M415 308c38-10 80-10 118 0"
        stroke="#06abdd"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M428 274c26-10 52-10 78 0"
        stroke="#611d16"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.55"
      />

      <g transform="translate(142 235)">
        <rect x="0" y="0" width="210" height="140" rx="18" fill="url(#accent)" opacity="0.92" />
        <rect x="18" y="20" width="130" height="16" rx="8" fill="#ffffff" opacity="0.55" />
        <rect x="18" y="46" width="164" height="12" rx="6" fill="#ffffff" opacity="0.35" />
        <rect x="18" y="66" width="150" height="12" rx="6" fill="#ffffff" opacity="0.35" />
        <rect x="18" y="98" width="78" height="26" rx="13" fill="#06abdd" opacity="0.9" />
      </g>
    </svg>
  )
}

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
                <div className="text-xs text-white/80">Research data collection and analytics</div>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center">
              <div className="relative">
                {/* <BrandIllustration /> */}
                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-2xl bg-white/25 blur-sm" />
                <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-white/20 blur-sm" />
              </div>
            </div>

            <div className="text-xs text-white/85">
              Trusted by field teams. Built for secure access.
              <div className="mt-1">© {new Date().getFullYear()} KEMRI. All rights reserved.</div>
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

