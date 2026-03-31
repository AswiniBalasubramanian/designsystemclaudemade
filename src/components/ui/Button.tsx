import React from 'react'
import { cn } from '@/lib/utils'
import { Spinner } from './Spinner'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const variantClasses: Record<string, string> = {
  primary:   'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 border border-primary-600',
  secondary: 'bg-white dark:bg-dark-bg text-notion-text dark:text-dark-text border border-notion-border dark:border-dark-border hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover',
  ghost:     'bg-transparent text-notion-text dark:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover border border-transparent',
  danger:    'bg-danger text-white hover:bg-red-600 active:bg-red-700 border border-red-600',
}

const sizeClasses: Record<string, string> = {
  sm: 'h-7 px-3 text-xs rounded-sm gap-1.5',
  md: 'h-8 px-3.5 text-sm rounded gap-2',
  lg: 'h-9 px-5 text-base rounded-md gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-1 select-none',
        variantClasses[variant],
        sizeClasses[size],
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading ? <Spinner size={14} /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
