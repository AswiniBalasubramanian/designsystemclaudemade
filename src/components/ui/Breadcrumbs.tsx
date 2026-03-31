import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface BreadcrumbItem {
  label: string
  href?: string
  onClick?: () => void
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1', className)}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <div key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} className="text-notion-text-tertiary dark:text-dark-text-tertiary flex-shrink-0" />}
            {isLast || (!item.href && !item.onClick) ? (
              <span className={cn('text-sm', isLast ? 'text-notion-text dark:text-dark-text font-medium' : 'text-notion-text-secondary dark:text-dark-text-secondary')}>
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                onClick={e => { if (item.onClick) { e.preventDefault(); item.onClick() } }}
                className="text-sm text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text transition-colors"
              >
                {item.label}
              </a>
            )}
          </div>
        )
      })}
    </nav>
  )
}
