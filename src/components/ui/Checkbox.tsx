import React from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  description?: string
  indeterminate?: boolean
}

export function Checkbox({ label, description, indeterminate, className, id, ...props }: CheckboxProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={inputId} className={cn('flex items-start gap-2.5 cursor-pointer group', props.disabled && 'opacity-50 cursor-not-allowed', className)}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          id={inputId}
          type="checkbox"
          ref={el => { if (el) el.indeterminate = indeterminate ?? false }}
          className="sr-only peer"
          {...props}
        />
        <div className={cn(
          'w-4 h-4 rounded-sm border border-notion-border dark:border-dark-border transition-all duration-100',
          'peer-checked:bg-primary-500 peer-checked:border-primary-500',
          'peer-indeterminate:bg-primary-500 peer-indeterminate:border-primary-500',
          'group-hover:border-notion-border-dark dark:group-hover:border-dark-border-dark',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-primary-200 peer-focus-visible:ring-offset-1',
          'flex items-center justify-center'
        )}>
          {indeterminate ? (
            <Minus size={10} className="text-white opacity-0 peer-checked:opacity-100" />
          ) : (
            <Check size={10} className="text-white" />
          )}
        </div>
      </div>
      {(label || description) && (
        <div>
          {label && <div className="text-sm text-notion-text dark:text-dark-text">{label}</div>}
          {description && <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mt-0.5">{description}</div>}
        </div>
      )}
    </label>
  )
}
