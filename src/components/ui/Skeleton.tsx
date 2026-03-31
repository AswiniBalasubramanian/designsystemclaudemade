import { cn } from '@/lib/utils'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  rounded?: boolean
  className?: string
}

export function Skeleton({ width, height, rounded = false, className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-skeleton-pulse bg-notion-bg-hover dark:bg-dark-bg-hover',
        rounded ? 'rounded-full' : 'rounded',
        className
      )}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    />
  )
}

interface SkeletonTextProps {
  lines?: number
  className?: string
}

export function SkeletonText({ lines = 3, className }: SkeletonTextProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={14}
          className={i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'}
        />
      ))}
    </div>
  )
}

interface SkeletonAvatarProps {
  size?: number
  rounded?: boolean
}

export function SkeletonAvatar({ size = 36, rounded = true }: SkeletonAvatarProps) {
  return <Skeleton width={size} height={size} rounded={rounded} />
}

interface SkeletonCardProps {
  className?: string
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div className={cn('p-4 border border-notion-border dark:border-dark-border rounded-md space-y-3', className)}>
      <div className="flex items-center gap-3">
        <SkeletonAvatar size={40} />
        <div className="flex-1 space-y-2">
          <Skeleton height={14} className="w-1/3" />
          <Skeleton height={12} className="w-1/2" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}
