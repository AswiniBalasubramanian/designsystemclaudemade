import { cn } from '@/lib/utils'

export interface TabItem {
  id: string
  label: string
  icon?: React.ReactNode
  badge?: string | number
}

export interface TabsProps {
  items: TabItem[]
  activeId: string
  onChange: (id: string) => void
  variant?: 'underline' | 'pill'
  className?: string
}

export function Tabs({ items, activeId, onChange, variant = 'underline', className }: TabsProps) {
  return (
    <div
      className={cn(
        'flex',
        variant === 'underline' ? 'border-b border-notion-border dark:border-dark-border gap-0' : 'gap-1 p-1 bg-notion-bg-secondary dark:bg-dark-bg-secondary rounded-md',
        className
      )}
    >
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={cn(
            'flex items-center gap-2 text-sm font-medium transition-colors duration-100 focus:outline-none',
            variant === 'underline'
              ? cn(
                  'px-4 py-2.5 border-b-2 -mb-px',
                  item.id === activeId
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text hover:border-notion-border-dark'
                )
              : cn(
                  'px-3 py-1.5 rounded',
                  item.id === activeId
                    ? 'bg-white dark:bg-dark-bg shadow-sm text-notion-text dark:text-dark-text'
                    : 'text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text'
                )
          )}
        >
          {item.icon}
          {item.label}
          {item.badge !== undefined && (
            <span className="text-xs bg-notion-bg-hover dark:bg-dark-bg-hover text-notion-text-secondary dark:text-dark-text-secondary rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
              {item.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
