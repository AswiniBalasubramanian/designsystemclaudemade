import { cn } from '@/lib/utils'

interface DividerProps {
  label?: string
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

export function Divider({ label, className, orientation = 'horizontal' }: DividerProps) {
  if (orientation === 'vertical') {
    return <div className={cn('w-px bg-notion-border dark:bg-dark-border self-stretch', className)} />
  }

  if (label) {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <div className="flex-1 h-px bg-notion-border dark:bg-dark-border" />
        <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary font-medium">{label}</span>
        <div className="flex-1 h-px bg-notion-border dark:bg-dark-border" />
      </div>
    )
  }

  return <div className={cn('h-px bg-notion-border dark:bg-dark-border', className)} />
}
