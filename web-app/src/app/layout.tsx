import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/hooks/useAuth'
import { SessionTimeout } from '@/components/security/SessionTimeout'
import { AlertCenter } from '@/components/alerts/AlertCenter'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'KEMRI Dashboard',
  description: 'KEMRI Field Research Data Collection Platform',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <div className="min-h-screen bg-background text-foreground">
            {children}
            <SessionTimeout />
            <AlertCenter />
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
