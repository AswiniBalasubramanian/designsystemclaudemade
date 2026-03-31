import React, { useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: string
  onChange?: (value: string) => void
  wrapperClassName?: string
}

export function SearchInput({ value: externalValue, onChange, wrapperClassName, className, ...props }: SearchInputProps) {
  const [internalValue, setInternalValue] = useState('')
  const value = externalValue !== undefined ? externalValue : internalValue

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    if (externalValue === undefined) setInternalValue(v)
    onChange?.(v)
  }

  const handleClear = () => {
    if (externalValue === undefined) setInternalValue('')
    onChange?.('')
  }

  return (
    <div className={cn('relative flex items-center', wrapperClassName)}>
      <Search size={14} className="absolute left-3 text-notion-text-secondary dark:text-dark-text-secondary pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        className={cn(
          'w-full h-8 pl-9 pr-8 text-sm text-notion-text dark:text-dark-text',
          'bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded',
          'placeholder:text-notion-placeholder',
          'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500',
          'transition-colors duration-100',
          '[&::-webkit-search-cancel-button]:hidden',
          className
        )}
        {...props}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-2.5 text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
