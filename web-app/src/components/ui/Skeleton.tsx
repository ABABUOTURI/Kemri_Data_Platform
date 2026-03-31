import { Shimmer } from './Shimmer'

type SkeletonProps = {
  className?: string
  rounded?: 'md' | 'xl'
  shimmer?: boolean
}

export function Skeleton({ className = '', rounded = 'md', shimmer = true }: SkeletonProps) {
  const radius = rounded === 'xl' ? 'rounded-xl' : 'rounded-md'
  return (
    <div
      className={`relative overflow-hidden bg-gray-200 dark:bg-gray-700 ${radius} ${className}`}
    >
      {shimmer ? <Shimmer /> : null}
    </div>
  )
}
