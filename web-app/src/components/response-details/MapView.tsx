'use client'

import type { ResponseDetails } from '@/store/useResponseDetailsStore'

type MapViewProps = {
  gps?: ResponseDetails['gps']
}

export function MapView({ gps }: MapViewProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">GPS Location</p>
      {!gps && (
        <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
          No location data available.
        </div>
      )}
      {gps && (
        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
          <iframe
            title="GPS Location"
            className="h-48 w-full"
            loading="lazy"
            src={`https://www.google.com/maps?q=${gps.lat},${gps.lng}&z=14&output=embed`}
          />
        </div>
      )}
    </div>
  )
}
