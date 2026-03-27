'use client'

import { Card } from '@/components/ui/card'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = ['6a', '9a', '12p', '3p', '6p', '9p']

const intensity = [
  [2, 4, 3, 5, 2, 1],
  [3, 2, 4, 4, 3, 2],
  [4, 3, 5, 4, 3, 2],
  [2, 3, 4, 5, 4, 2],
  [3, 4, 5, 5, 3, 2],
  [1, 2, 3, 2, 2, 1],
  [1, 1, 2, 2, 1, 1],
]

const colorMap = ['bg-slate-100', 'bg-sky-100', 'bg-sky-200', 'bg-sky-300', 'bg-sky-400', 'bg-sky-500']

export function ActivityHeatmap() {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Activity Heatmap</p>
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[360px]">
          <div className="grid grid-cols-[50px_repeat(6,1fr)] gap-1 text-xs text-slate-500">
            <div></div>
            {hours.map((hour) => (
              <div key={hour} className="text-center">
                {hour}
              </div>
            ))}
            {days.map((day, rowIndex) => (
              <>
                <div key={`${day}-label`} className="flex items-center">
                  {day}
                </div>
                {hours.map((hour, colIndex) => (
                  <div
                    key={`${day}-${hour}`}
                    className={`h-6 rounded ${colorMap[intensity[rowIndex][colIndex]]}`}
                  />
                ))}
              </>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
