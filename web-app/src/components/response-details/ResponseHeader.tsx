'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import type { ResponseDetails } from '@/store/useResponseDetailsStore'

type ResponseHeaderProps = {
  response: ResponseDetails
}

const statusVariantMap: Record<ResponseDetails['status'], 'warning' | 'success' | 'destructive'> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'destructive',
}

export function ResponseHeader({ response }: ResponseHeaderProps) {
  const router = useRouter()

  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-1 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{response.surveyName}</h1>
          <p className="text-sm text-slate-500">
            {response.fieldStaffName} • {response.submittedAt}
          </p>
        </div>
      </div>
      <Badge variant={statusVariantMap[response.status]}>{response.status.toUpperCase()}</Badge>
    </div>
  )
}
