import React from 'react'
import { cn } from '@/lib/utils'

export interface InlineSuggestionProps {
  prefix: string
  suggestion: string
  onAccept?: () => void
  onDismiss?: () => void
  className?: string
}

export function InlineSuggestion({ prefix, suggestion, onAccept, onDismiss, className }: InlineSuggestionProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') { e.preventDefault(); onAccept?.() }
    if (e.key === 'Escape') { e.preventDefault(); onDismiss?.() }
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        'font-mono text-sm px-3 py-2 rounded-md border border-notion-border dark:border-dark-border bg-white dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-primary-200',
        className
      )}
    >
      <span className="text-notion-text dark:text-dark-text">{prefix}</span>
      <span className="text-notion-text-tertiary dark:text-dark-text-tertiary opacity-60">{suggestion}</span>
    </div>
  )
}
