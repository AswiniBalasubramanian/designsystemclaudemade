import { X, Info, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  children: React.ReactNode
  onDismiss?: () => void
  icon?: React.ReactNode
  className?: string
}

const variantConfig = {
  info:    { bg: 'bg-info-bg',    text: 'text-info-text',    border: 'border-info-border',    Icon: Info },
  success: { bg: 'bg-success-bg', text: 'text-success-text', border: 'border-success-border', Icon: CheckCircle },
  warning: { bg: 'bg-warning-bg', text: 'text-warning-text', border: 'border-warning-border', Icon: AlertTriangle },
  danger:  { bg: 'bg-danger-bg',  text: 'text-danger-text',  border: 'border-danger-border',  Icon: AlertCircle },
}

export function Alert({ variant = 'info', title, children, onDismiss, icon, className }: AlertProps) {
  const { bg, text, border, Icon } = variantConfig[variant]

  return (
    <div className={cn('flex gap-3 p-4 rounded-md border', bg, border, className)}>
      <div className={cn('flex-shrink-0 mt-0.5', text)}>
        {icon ?? <Icon size={16} />}
      </div>
      <div className="flex-1 min-w-0">
        {title && <div className={cn('text-sm font-semibold mb-1', text)}>{title}</div>}
        <div className={cn('text-sm', text, 'opacity-90')}>{children}</div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={cn('flex-shrink-0 mt-0.5', text, 'opacity-60 hover:opacity-100 transition-opacity')}
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
