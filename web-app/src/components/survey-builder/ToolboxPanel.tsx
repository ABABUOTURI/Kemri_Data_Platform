'use client'

import { useDraggable } from '@dnd-kit/core'
import { GripVertical } from 'lucide-react'

const TOOLBOX = [
  {
    label: 'Basic Inputs',
    items: ['Text', 'Paragraph', 'Number', 'Email', 'Phone'],
  },
  {
    label: 'Choice Inputs',
    items: ['Dropdown', 'Radio', 'Checkbox', 'Multi-select'],
  },
  {
    label: 'Media',
    items: ['Image upload', 'Audio', 'Video'],
  },
  {
    label: 'Location',
    items: ['GPS / Location'],
  },
  {
    label: 'Advanced',
    items: ['Rating', 'Matrix', 'Date picker', 'Time picker'],
  },
  {
    label: 'Structural',
    items: ['Section', 'Divider'],
  },
] as const

type ToolboxPanelProps = {
  onAdd: (type: string) => void
}

const normalizeType = (value: string) =>
  value
    .toLowerCase()
    .replace(/\/\s*/g, '-')
    .replace(/\s+/g, '-')
    .replace('image-upload', 'image')
    .replace('gps-location', 'gps')
    .replace('multi-select', 'multi-select')
    .replace('date-picker', 'date')
    .replace('time-picker', 'time')

function ToolboxItem({ type, onAdd }: { type: string; onAdd: (type: string) => void }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `tool-${type}`,
    data: { from: 'toolbox', type },
  })

  return (
    <button
      ref={setNodeRef}
      type="button"
      onClick={() => onAdd(type)}
      className={`flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:border-primary/40 hover:bg-primary/10 ${
        isDragging ? 'opacity-60' : ''
      }`}
      {...listeners}
      {...attributes}
    >
      <span>{type}</span>
      <GripVertical className="h-4 w-4 text-slate-400" />
    </button>
  )
}

export function ToolboxPanel({ onAdd }: ToolboxPanelProps) {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-slate-900">Question Toolbox</p>
        <p className="text-xs text-slate-500">Drag or click to add</p>
      </div>
      <div className="space-y-3">
        {TOOLBOX.map((group) => (
          <div key={group.label} className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {group.label}
            </p>
            <div className="space-y-2">
              {group.items.map((item) => (
                <ToolboxItem key={item} type={normalizeType(item)} onAdd={onAdd} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
