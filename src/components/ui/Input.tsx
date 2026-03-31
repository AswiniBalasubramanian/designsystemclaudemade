import React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  leftAdornment?: React.ReactNode
  rightAdornment?: React.ReactNode
  wrapperClassName?: string
}

const baseInput = [
  'w-full h-8 px-3 text-sm text-notion-text dark:text-dark-text',
  'bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded',
  'placeholder:text-notion-placeholder',
  'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  'transition-colors duration-100',
].join(' ')

export function Input({
  label,
  helperText,
  error,
  leftAdornment,
  rightAdornment,
  wrapperClassName,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-notion-text dark:text-dark-text">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftAdornment && (
          <div className="absolute left-3 flex items-center text-notion-text-secondary dark:text-dark-text-secondary pointer-events-none">
            {leftAdornment}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            baseInput,
            leftAdornment && 'pl-9',
            rightAdornment && 'pr-9',
            error && 'border-danger focus:ring-danger/20 focus:border-danger',
            className
          )}
          {...props}
        />
        {rightAdornment && (
          <div className="absolute right-3 flex items-center text-notion-text-secondary dark:text-dark-text-secondary pointer-events-none">
            {rightAdornment}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
      {!error && helperText && <p className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{helperText}</p>}
    </div>
  )
}
