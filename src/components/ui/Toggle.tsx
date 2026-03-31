import React from 'react'
import { cn } from '@/lib/utils'

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  description?: string
  size?: 'sm' | 'md'
}

export function Toggle({ label, description, size = 'md', className, id, ...props }: ToggleProps) {
  const inputId = id ?? `toggle-${label?.toLowerCase().replace(/\s+/g, '-')}`
  const trackSize = size === 'sm' ? 'w-8 h-[18px]' : 'w-11 h-6'
  const thumbSize = size === 'sm' ? 'w-3.5 h-3.5 top-[1px] left-[1px]' : 'w-[18px] h-[18px] top-[3px] left-[3px]'
  const thumbTranslate = size === 'sm' ? 'peer-checked:translate-x-[14px]' : 'peer-checked:translate-x-5'

  return (
    <label htmlFor={inputId} className={cn('flex items-start gap-3 cursor-pointer group', props.disabled && 'opacity-50 cursor-not-allowed', className)}>
      <div className="relative flex-shrink-0">
        <input id={inputId} type="checkbox" className="sr-only peer" {...props} />
        <div className={cn(
          'rounded-full transition-colors duration-200',
          'bg-notion-bg-selected dark:bg-dark-bg-selected peer-checked:bg-primary-500',
          trackSize
        )} />
        <div className={cn(
          'absolute rounded-full bg-white shadow-sm transition-transform duration-200',
          thumbSize,
          thumbTranslate
        )} />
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
