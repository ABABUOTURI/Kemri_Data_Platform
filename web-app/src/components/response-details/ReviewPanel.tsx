'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ResponseDetails } from '@/store/useResponseDetailsStore'

type ReviewPanelProps = {
  response: ResponseDetails
  onUpdateStatus: (status: ResponseDetails['status'], comment?: string) => void
}

const statusVariantMap: Record<ResponseDetails['status'], 'warning' | 'success' | 'destructive'> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'destructive',
}

export function ReviewPanel({ response, onUpdateStatus }: ReviewPanelProps) {
  const [comment, setComment] = useState(response.review?.comment ?? '')
  const isReviewed = response.status !== 'pending'

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900">Review Panel</p>
        <Badge variant={statusVariantMap[response.status]}>{response.status.toUpperCase()}</Badge>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => onUpdateStatus('approved', comment)}
            disabled={isReviewed}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onUpdateStatus('rejected', comment)}
            disabled={isReviewed}
          >
            Reject
          </Button>
        </div>

        <label className="space-y-2 text-sm text-slate-600">
          Comment (optional)
          <textarea
            className="min-h-[110px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            disabled={isReviewed}
          />
        </label>

        {response.review && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            Reviewed by {response.review.reviewedBy} on{' '}
            {new Date(response.review.reviewedAt).toLocaleString()}
          </div>
        )}
      </div>
    </div>
  )
}
