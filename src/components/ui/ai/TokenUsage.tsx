import { Progress } from '@/components/ui/Progress'
import { cn } from '@/lib/utils'

export interface TokenUsageProps {
  used: number
  limit: number
  breakdown?: { prompt: number; completion: number }
  label?: string
  className?: string
}

export function TokenUsage({ used, limit, breakdown, label = 'Tokens', className }: TokenUsageProps) {
  const pct = Math.min(100, Math.round((used / limit) * 100))
  const variant = pct >= 95 ? 'danger' : pct >= 80 ? 'warning' : 'default'

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-notion-text-secondary dark:text-dark-text-secondary font-medium">{label}</span>
        <span className={cn(
          'font-medium',
          variant === 'danger' ? 'text-danger' : variant === 'warning' ? 'text-warning' : 'text-notion-text dark:text-dark-text'
        )}>
          {used.toLocaleString()} / {limit.toLocaleString()}
        </span>
      </div>
      <Progress value={pct} variant={variant} size="sm" />
      {breakdown && (
        <div className="flex gap-4 text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">
          <span>Prompt: {breakdown.prompt.toLocaleString()}</span>
          <span>Completion: {breakdown.completion.toLocaleString()}</span>
        </div>
      )}
    </div>
  )
}
