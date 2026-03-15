'use client'

import {
  Bell,
  Image,
  RefreshCcw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
} from 'lucide-react'

export type SettingsSection =
  | 'general'
  | 'preferences'
  | 'security'
  | 'sync'
  | 'uploads'
  | 'media'
  | 'notifications'

type SettingsSidebarProps = {
  active: SettingsSection
  onChange: (section: SettingsSection) => void
}

const items: {
  id: SettingsSection
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'general', label: 'General Information', icon: Settings },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'sync', label: 'Sync Settings', icon: RefreshCcw },
  { id: 'uploads', label: 'File Uploads', icon: Upload },
  { id: 'media', label: 'Media Types', icon: Image },
  { id: 'notifications', label: 'Notifications', icon: Bell },
]

export function SettingsSidebar({ active, onChange }: SettingsSidebarProps) {
  return (
    <div className="space-y-2">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
              isActive
                ? 'bg-white text-primary shadow-sm'
                : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
