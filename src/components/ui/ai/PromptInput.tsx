import React, { useState, useRef } from 'react'
import { Send, Paperclip, Image } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ModelSelector } from './ModelSelector'

export interface PromptInputProps {
  onSubmit?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  model?: string
  onModelChange?: (model: string) => void
  maxLength?: number
  className?: string
}

const MAX_ROWS = 5
const ROW_HEIGHT = 24

export function PromptInput({
  onSubmit,
  placeholder = 'Ask anything… (Ctrl+Enter to send)',
  disabled = false,
  model,
  onModelChange,
  maxLength = 4000,
  className,
}: PromptInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value)
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = Math.min(el.scrollHeight, MAX_ROWS * ROW_HEIGHT + 16) + 'px'
    }
  }

  const handleSubmit = () => {
    if (!value.trim() || disabled) return
    onSubmit?.(value.trim())
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const nearLimit = value.length > maxLength * 0.9

  return (
    <div className={cn(
      'border border-notion-border dark:border-dark-border rounded-md bg-white dark:bg-dark-bg shadow-sm transition-shadow',
      !disabled && 'focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100',
      disabled && 'opacity-60',
      className
    )}>
      {/* Model selector row */}
      {model !== undefined && onModelChange && (
        <div className="px-3 pt-2.5">
          <ModelSelector value={model} onChange={onModelChange} />
        </div>
      )}

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        rows={1}
        className={cn(
          'w-full px-4 pt-3 pb-2 text-sm text-notion-text dark:text-dark-text bg-transparent resize-none',
          'placeholder:text-notion-placeholder focus:outline-none',
          'min-h-[40px]'
        )}
        style={{ lineHeight: `${ROW_HEIGHT}px` }}
      />

      {/* Toolbar */}
      <div className="flex items-center gap-2 px-3 pb-2.5">
        <button
          disabled={disabled}
          className="p-1.5 rounded text-notion-text-tertiary dark:text-dark-text-tertiary hover:text-notion-text dark:hover:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover transition-colors disabled:opacity-40"
          title="Attach file"
        >
          <Paperclip size={15} />
        </button>
        <button
          disabled={disabled}
          className="p-1.5 rounded text-notion-text-tertiary dark:text-dark-text-tertiary hover:text-notion-text dark:hover:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover transition-colors disabled:opacity-40"
          title="Attach image"
        >
          <Image size={15} />
        </button>

        <div className="flex-1" />

        <span className={cn(
          'text-xs',
          nearLimit ? 'text-warning font-medium' : 'text-notion-text-tertiary dark:text-dark-text-tertiary'
        )}>
          {value.length}/{maxLength}
        </span>

        <button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          className={cn(
            'flex items-center justify-center w-7 h-7 rounded transition-colors',
            value.trim() && !disabled
              ? 'bg-primary-500 text-white hover:bg-primary-600'
              : 'bg-notion-bg-hover dark:bg-dark-bg-hover text-notion-text-tertiary dark:text-dark-text-tertiary cursor-not-allowed'
          )}
          title="Send (Ctrl+Enter)"
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  )
}
