import React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
  wrapperClassName?: string
  resize?: 'none' | 'vertical' | 'both'
}

export function Textarea({
  label,
  helperText,
  error,
  wrapperClassName,
  className,
  id,
  resize = 'vertical',
  rows = 4,
  ...props
}: TextareaProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-notion-text dark:text-dark-text">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={cn(
          'w-full px-3 py-2 text-sm text-notion-text dark:text-dark-text',
          'bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded',
          'placeholder:text-notion-placeholder',
          'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-100',
          resize === 'none' && 'resize-none',
          resize === 'vertical' && 'resize-y',
          resize === 'both' && 'resize',
          error && 'border-danger focus:ring-danger/20 focus:border-danger',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-danger">{error}</p>}
      {!error && helperText && <p className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{helperText}</p>}
    </div>
  )
}
