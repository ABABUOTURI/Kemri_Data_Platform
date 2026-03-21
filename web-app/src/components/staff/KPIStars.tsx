'use client'

type KPIStarsProps = {
  rating: number
}

export function KPIStars({ rating }: KPIStarsProps) {
  const total = 5
  return (
    <div className="flex items-center gap-1" title={`Performance rating: ${rating} out of 5`}>
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={`text-sm ${index < rating ? 'text-amber-400' : 'text-slate-300'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}
