import { cn } from '@/lib/utils'

export interface ProgressProps {
  value: number
  size?: 'sm' | 'md'
  variant?: 'default' | 'success' | 'warning' | 'danger'
  showLabel?: boolean
  className?: string
}

const variantBar: Record<string, string> = {
  default: 'bg-primary-500',
  success: 'bg-success',
  warning: 'bg-warning',
  danger:  'bg-danger',
}

export function Progress({ value, size = 'md', variant = 'default', showLabel = false, className }: ProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className={cn(
        'flex-1 rounded-full bg-notion-bg-hover dark:bg-dark-bg-hover overflow-hidden',
        size === 'sm' ? 'h-1.5' : 'h-2.5'
      )}>
        <div
          className={cn('h-full rounded-full transition-all duration-300', variantBar[variant])}
          style={{ width: `${clampedValue}%` }}
          role="progressbar"
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-notion-text-secondary dark:text-dark-text-secondary w-9 text-right">
          {clampedValue}%
        </span>
      )}
    </div>
  )
}
