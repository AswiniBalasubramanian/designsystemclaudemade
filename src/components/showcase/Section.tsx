import { cn } from '@/lib/utils'

interface SectionProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function Section({ title, description, children, className }: SectionProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <h2 className="text-xl font-semibold text-notion-text dark:text-dark-text">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-notion-text-secondary dark:text-dark-text-secondary">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}
