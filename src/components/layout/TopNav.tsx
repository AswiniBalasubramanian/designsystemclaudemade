import { Moon, Sun, Menu, Layers } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TopNavProps {
  darkMode: boolean
  onToggleDark: () => void
  onToggleSidebar?: () => void
  sidebarCollapsed?: boolean
  className?: string
}

export function TopNav({ darkMode, onToggleDark, onToggleSidebar, className }: TopNavProps) {
  return (
    <header
      className={cn(
        'h-[52px] flex items-center justify-between px-4 border-b border-notion-border dark:border-dark-border bg-white/90 dark:bg-dark-bg/90 backdrop-blur-sm sticky top-0 z-20',
        className
      )}
    >
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text-secondary dark:text-dark-text-secondary transition-colors"
          >
            <Menu size={18} />
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-notion-text dark:bg-dark-text rounded flex items-center justify-center">
            <Layers size={14} className="text-white dark:text-dark-bg" />
          </div>
          <span className="text-sm font-semibold text-notion-text dark:text-dark-text">Design System</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-notion-text-secondary dark:text-dark-text-secondary hidden sm:inline">Notion-inspired B2B</span>
        <button
          onClick={onToggleDark}
          className="p-1.5 rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text-secondary dark:text-dark-text-secondary transition-colors"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
