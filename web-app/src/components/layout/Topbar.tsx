import { Bell, UserCircle2 } from 'lucide-react'

export function Topbar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-kemri-primary/40 bg-white px-4">
      <div className="text-sm font-medium text-kemri-black">
        KEMRI Field Research Data Collection Platform
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative rounded-full border border-kemri-primary/40 bg-white p-2 text-kemri-primary hover:bg-kemri-primary hover:text-white"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 text-sm text-kemri-black">
          <UserCircle2 className="h-6 w-6" />
          <span>Signed in</span>
        </div>
      </div>
    </header>
  )
}

