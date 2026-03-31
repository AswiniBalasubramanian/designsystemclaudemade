import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { cn } from '@/lib/utils'

export interface DropdownItem {
  label: string
  icon?: React.ReactNode
  shortcut?: string
  variant?: 'default' | 'danger'
  disabled?: boolean
  onClick?: () => void
}

export interface DropdownSeparator {
  separator: true
}

export interface DropdownProps {
  trigger: React.ReactNode
  items: (DropdownItem | DropdownSeparator)[]
  align?: 'left' | 'right'
  width?: number
}

function isSeparator(item: DropdownItem | DropdownSeparator): item is DropdownSeparator {
  return 'separator' in item
}

export function Dropdown({ trigger, items, align = 'left', width = 200 }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setPos({
        top: rect.bottom + window.scrollY + 4,
        left: align === 'right'
          ? rect.right + window.scrollX - width
          : rect.left + window.scrollX,
      })
    }
    setOpen(v => !v)
  }

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <>
      <div ref={triggerRef} className="inline-flex" onClick={handleTriggerClick}>
        {trigger}
      </div>
      {open && ReactDOM.createPortal(
        <div
          ref={menuRef}
          className="fixed z-[150] bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md shadow-notion-float p-1 animate-fade-in"
          style={{ top: pos.top, left: pos.left, width }}
        >
          {items.map((item, i) => {
            if (isSeparator(item)) {
              return <div key={i} className="h-px bg-notion-border dark:bg-dark-border my-1" />
            }
            return (
              <button
                key={i}
                disabled={item.disabled}
                onClick={() => { item.onClick?.(); setOpen(false) }}
                className={cn(
                  'flex items-center gap-2 w-full px-3 py-1.5 text-sm rounded-sm text-left transition-colors',
                  item.variant === 'danger'
                    ? 'text-danger hover:bg-danger-bg'
                    : 'text-notion-text dark:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover',
                  item.disabled && 'opacity-40 cursor-not-allowed'
                )}
              >
                {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary font-mono">{item.shortcut}</span>
                )}
              </button>
            )
          })}
        </div>,
        document.body
      )}
    </>
  )
}
