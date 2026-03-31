'use client'

import { useEffect, useState } from 'react'

export function DelayedSkeleton({
  delayMs = 350,
  placeholder,
  children,
}: {
  delayMs?: number
  placeholder: React.ReactNode
  children: React.ReactNode
}) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), delayMs)
    return () => window.clearTimeout(t)
  }, [delayMs])

  return <>{show ? children : placeholder}</>
}
