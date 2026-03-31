import React from 'react'
import { cn } from '@/lib/utils'

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  description?: string
}

export function Radio({ label, description, className, id, ...props }: RadioProps) {
  const inputId = id ?? `radio-${label?.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <label htmlFor={inputId} className={cn('flex items-start gap-2.5 cursor-pointer group', props.disabled && 'opacity-50 cursor-not-allowed', className)}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input id={inputId} type="radio" className="sr-only peer" {...props} />
        <div className={cn(
          'w-4 h-4 rounded-full border-2 border-notion-border dark:border-dark-border transition-all duration-100',
          'group-hover:border-notion-border-dark',
          'peer-checked:border-primary-500',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-primary-200 peer-focus-visible:ring-offset-1',
          'flex items-center justify-center'
        )}>
          <div className="w-2 h-2 rounded-full bg-primary-500 opacity-0 peer-checked:opacity-100 transition-opacity" />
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
