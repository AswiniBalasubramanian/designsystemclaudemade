import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helperText?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
  wrapperClassName?: string
}

export function Select({
  label,
  helperText,
  error,
  options,
  placeholder,
  wrapperClassName,
  className,
  id,
  ...props
}: SelectProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-notion-text dark:text-dark-text">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          className={cn(
            'w-full h-8 pl-3 pr-8 text-sm text-notion-text dark:text-dark-text appearance-none',
            'bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded',
            'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500',
            'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
            'transition-colors duration-100',
            error && 'border-danger',
            className
          )}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(opt => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-notion-text-secondary pointer-events-none" />
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
      {!error && helperText && <p className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{helperText}</p>}
    </div>
  )
}
