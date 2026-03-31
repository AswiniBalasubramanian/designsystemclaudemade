import { cn } from '@/lib/utils'

interface ComponentDemoProps {
  children: React.ReactNode
  className?: string
  centered?: boolean
  noPad?: boolean
}

export function ComponentDemo({ children, className, centered = true, noPad = false }: ComponentDemoProps) {
  return (
    <div
      className={cn(
        'border border-notion-border dark:border-dark-border rounded-md bg-white dark:bg-dark-bg overflow-auto',
        !noPad && 'p-8',
        centered && 'flex items-center justify-center min-h-[120px]',
        className
      )}
    >
      {children}
    </div>
  )
}
