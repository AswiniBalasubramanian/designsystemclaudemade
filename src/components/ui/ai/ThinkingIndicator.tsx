import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/Spinner'

export interface ThinkingIndicatorProps {
  variant?: 'dots' | 'text'
  label?: string
  className?: string
}

export function ThinkingIndicator({ variant = 'dots', label = 'Thinking', className }: ThinkingIndicatorProps) {
  if (variant === 'text') {
    return (
      <div className={cn('flex items-center gap-2 text-sm text-notion-text-secondary dark:text-dark-text-secondary', className)}>
        <Spinner size={14} className="text-primary-500" />
        <span>{label}…</span>
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      {[0, 160, 320].map((delay) => (
        <span
          key={delay}
          className="w-2 h-2 rounded-full bg-notion-text-tertiary dark:bg-dark-text-tertiary animate-dot-bounce inline-block"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  )
}
