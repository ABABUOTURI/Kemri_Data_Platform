'use client'

import { Card } from '@/components/ui/card'

type MapViewProps = {
  lat: number
  lng: number
}

export function MapView({ lat, lng }: MapViewProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Map Visualization</p>
      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
        <iframe
          title="Response Locations"
          className="h-52 w-full"
          loading="lazy"
          src={`https://www.google.com/maps?q=${lat},${lng}&z=6&output=embed`}
        />
      </div>
    </Card>
  )
}
