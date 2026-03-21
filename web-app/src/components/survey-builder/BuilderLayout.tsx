'use client'

import { ReactNode } from 'react'

type BuilderLayoutProps = {
  left: ReactNode
  center: ReactNode
  right: ReactNode
}

export function BuilderLayout({ left, center, right }: BuilderLayoutProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2.2fr)_minmax(0,1.1fr)]">
      <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">{left}</aside>
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        {center}
      </section>
      <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">{right}</aside>
    </div>
  )
}
