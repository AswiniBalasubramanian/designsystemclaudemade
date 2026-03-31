import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { cn } from '@/lib/utils'

interface PopoverProps {
  trigger: React.ReactNode
  content: React.ReactNode
  align?: 'left' | 'right' | 'center'
  width?: number
  className?: string
}

export function Popover({ trigger, content, align = 'left', width = 280, className }: PopoverProps) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      let left = rect.left + window.scrollX
      if (align === 'right') left = rect.right + window.scrollX - width
      if (align === 'center') left = rect.left + window.scrollX + rect.width / 2 - width / 2
      setPos({ top: rect.bottom + window.scrollY + 8, left })
    }
    setOpen(v => !v)
  }

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!popoverRef.current?.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) {
        setOpen(false)
      }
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
          ref={popoverRef}
          className={cn(
            'fixed z-[150] bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md shadow-notion-float animate-fade-in',
            className
          )}
          style={{ top: pos.top, left: pos.left, width }}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  )
}
