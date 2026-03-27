'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type SavedVisualization = {
  id: string
  title: string
  type: string
}

type SavedVisualizationsProps = {
  items: SavedVisualization[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export function SavedVisualizations({ items, onEdit, onDelete }: SavedVisualizationsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Card key={item.id} className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">{item.title}</p>
          <p className="text-xs text-slate-500">Type: {item.type}</p>
          <div className="mt-3 h-20 rounded-lg border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-400 flex items-center justify-center">
            Preview
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => onEdit(item.id)}>
              Edit
            </Button>
            <Button size="sm" variant="outline" onClick={() => onDelete(item.id)}>
              Delete
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
