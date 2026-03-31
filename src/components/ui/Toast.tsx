import React, { createContext, useContext, useReducer, useCallback } from 'react'
import ReactDOM from 'react-dom'
import { X, Info, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ToastOptions {
  title: string
  description?: string
  variant?: 'default' | 'success' | 'warning' | 'danger'
  duration?: number
}

interface ToastItem extends ToastOptions {
  id: string
}

type ToastAction = { type: 'ADD'; toast: ToastItem } | { type: 'REMOVE'; id: string }

interface ToastContextValue {
  toast: (options: ToastOptions) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

function toastReducer(state: ToastItem[], action: ToastAction): ToastItem[] {
  switch (action.type) {
    case 'ADD':    return [...state, action.toast]
    case 'REMOVE': return state.filter(t => t.id !== action.id)
    default:       return state
  }
}

const variantConfig = {
  default: { icon: Info,          iconClass: 'text-primary-500' },
  success: { icon: CheckCircle,   iconClass: 'text-success' },
  warning: { icon: AlertTriangle, iconClass: 'text-warning' },
  danger:  { icon: AlertCircle,   iconClass: 'text-danger' },
}

function ToastItem({ toast: t, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const { icon: Icon, iconClass } = variantConfig[t.variant ?? 'default']

  return (
    <div className="flex items-start gap-3 bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md shadow-notion-float p-4 min-w-[300px] max-w-[400px] animate-toast-in">
      <div className={cn('flex-shrink-0 mt-0.5', iconClass)}>
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-notion-text dark:text-dark-text">{t.title}</div>
        {t.description && (
          <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mt-0.5">{t.description}</div>
        )}
      </div>
      <button
        onClick={onDismiss}
        className="flex-shrink-0 text-notion-text-tertiary dark:text-dark-text-tertiary hover:text-notion-text dark:hover:text-dark-text transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, dispatch] = useReducer(toastReducer, [])

  const toast = useCallback((options: ToastOptions) => {
    const id = Math.random().toString(36).slice(2)
    const item: ToastItem = { ...options, id, duration: options.duration ?? 4000 }
    dispatch({ type: 'ADD', toast: item })
    setTimeout(() => dispatch({ type: 'REMOVE', id }), item.duration)
  }, [])

  const dismiss = useCallback((id: string) => dispatch({ type: 'REMOVE', id }), [])

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      {ReactDOM.createPortal(
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
          {toasts.map(t => (
            <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
