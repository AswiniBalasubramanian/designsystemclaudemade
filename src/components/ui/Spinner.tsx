import { cn } from '@/lib/utils'

interface SpinnerProps {
  size?: number
  className?: string
}

export function Spinner({ size = 16, className }: SpinnerProps) {
  return (
    <span
      className={cn('inline-block rounded-full border-2 border-current border-t-transparent animate-spinner', className)}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  )
}
