'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Eye, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'

type TopbarProps = {
  title: string
  onTitleChange: (value: string) => void
  onSave: () => void
  onPreview: () => void
  previewMode: boolean
  onTogglePreviewMode: () => void
}

export function Topbar({
  title,
  onTitleChange,
  onSave,
  onPreview,
  previewMode,
  onTogglePreviewMode,
}: TopbarProps) {
  const router = useRouter()
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
      <Button
        variant="outline"
        className="gap-2"
        onClick={() => router.push('/supervisor/survey-builder')}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>
      <Input
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        className="h-10 max-w-md"
        placeholder="Survey title"
      />
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="gap-2"
          onClick={onTogglePreviewMode}
        >
          <Eye className="h-4 w-4" />
          {previewMode ? 'Edit Mode' : 'Preview Mode'}
        </Button>
        <Button variant="outline" className="gap-2" onClick={onPreview}>
          <Eye className="h-4 w-4" />
          Preview
        </Button>
        <Button className="gap-2" onClick={onSave}>
          <Save className="h-4 w-4" />
          Save
        </Button>
      </div>
    </div>
  )
}
