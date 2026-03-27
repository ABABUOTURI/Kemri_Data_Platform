'use client'

type SettingsSidebarProps = {
  active: string
  items: { id: string; label: string }[]
  onSelect: (id: string) => void
}

export function SettingsSidebar({ active, items, onSelect }: SettingsSidebarProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Settings</p>
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
              active === item.id
                ? 'bg-primary/10 text-primary'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
