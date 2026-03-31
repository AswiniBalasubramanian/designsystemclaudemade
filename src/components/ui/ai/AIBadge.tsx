import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AIBadgeProps {
  variant?: 'default' | 'compact' | 'pill'
  label?: string
  className?: string
}

export function AIBadge({ variant = 'default', label = 'AI Generated', className }: AIBadgeProps) {
  if (variant === 'compact') {
    return (
      <span
        className={cn(
          'inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 text-primary-600 dark:text-primary-300',
          className
        )}
        title={label}
      >
        <Sparkles size={11} />
      </span>
    )
  }

  if (variant === 'pill') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300',
          className
        )}
      >
        <Sparkles size={11} />
        {label}
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300',
        className
      )}
    >
      <Sparkles size={11} />
      {label}
    </span>
  )
}
