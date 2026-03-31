import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/Progress'
import { Badge } from '@/components/ui/Badge'

export interface ConfidenceMeterProps {
  value: number
  label?: string
  variant?: 'bar' | 'badge' | 'ring'
  className?: string
}

function getLevel(value: number): { text: string; progressVariant: 'success' | 'warning' | 'danger'; badgeVariant: 'success' | 'warning' | 'danger' } {
  if (value >= 70) return { text: 'High',   progressVariant: 'success', badgeVariant: 'success' }
  if (value >= 40) return { text: 'Medium', progressVariant: 'warning', badgeVariant: 'warning' }
  return              { text: 'Low',    progressVariant: 'danger',  badgeVariant: 'danger'  }
}

export function ConfidenceMeter({ value, label = 'Confidence', variant = 'bar', className }: ConfidenceMeterProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const level = getLevel(clamped)

  if (variant === 'badge') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        {label && <span className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{label}</span>}
        <Badge variant={level.badgeVariant} size="sm">{level.text} ({clamped}%)</Badge>
      </div>
    )
  }

  if (variant === 'ring') {
    const r = 14
    const circ = 2 * Math.PI * r
    const offset = circ * (1 - clamped / 100)
    const colors: Record<string, string> = { success: '#3F9142', warning: '#CB8B1A', danger: '#E03E3E' }
    const color = colors[level.progressVariant]

    return (
      <div className={cn('flex items-center gap-3', className)}>
        <svg width="40" height="40" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r={r} fill="none" stroke="#E3E2E0" strokeWidth="3" />
          <circle
            cx="18" cy="18" r={r} fill="none"
            stroke={color} strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            transform="rotate(-90 18 18)"
          />
          <text x="18" y="18" textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="600" fill={color}>
            {clamped}%
          </text>
        </svg>
        {label && <span className="text-sm text-notion-text-secondary dark:text-dark-text-secondary">{label}</span>}
      </div>
    )
  }

  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-notion-text-secondary dark:text-dark-text-secondary">{label}</span>
        <span className="font-medium text-notion-text dark:text-dark-text">{clamped}% · {level.text}</span>
      </div>
      <Progress value={clamped} variant={level.progressVariant} size="sm" />
    </div>
  )
}
