'use client'

import { Button } from '@/components/ui/button'

type NavigationControlsProps = {
  isFirst: boolean
  isLast: boolean
  onPrev: () => void
  onNext: () => void
  onSubmit: () => void
}

export function NavigationControls({
  isFirst,
  isLast,
  onPrev,
  onNext,
  onSubmit,
}: NavigationControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
      <Button variant="outline" onClick={onPrev} disabled={isFirst}>
        Previous
      </Button>
      {isLast ? (
        <Button onClick={onSubmit}>Submit</Button>
      ) : (
        <Button onClick={onNext}>Next</Button>
      )}
    </div>
  )
}
