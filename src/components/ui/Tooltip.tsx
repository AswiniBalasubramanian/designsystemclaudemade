import { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { cn } from '@/lib/utils'

interface TooltipProps {
  content: React.ReactNode
  placement?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  children: React.ReactNode
}

export function Tooltip({ content, placement = 'top', delay = 300, children }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const show = () => {
    timerRef.current = setTimeout(() => setVisible(true), delay)
  }

  const hide = () => {
    clearTimeout(timerRef.current)
    setVisible(false)
  }

  useEffect(() => {
    if (!visible || !triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    const gap = 8
    const positions: Record<string, { top: number; left: number }> = {
      top:    { top: rect.top + window.scrollY - gap,            left: rect.left + window.scrollX + rect.width / 2 },
      bottom: { top: rect.bottom + window.scrollY + gap,         left: rect.left + window.scrollX + rect.width / 2 },
      left:   { top: rect.top + window.scrollY + rect.height / 2, left: rect.left + window.scrollX - gap },
      right:  { top: rect.top + window.scrollY + rect.height / 2, left: rect.right + window.scrollX + gap },
    }
    setPos(positions[placement])
  }, [visible, placement])

  const transformMap: Record<string, string> = {
    top:    'translateX(-50%) translateY(-100%)',
    bottom: 'translateX(-50%)',
    left:   'translateX(-100%) translateY(-50%)',
    right:  'translateY(-50%)',
  }

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {children}
      </div>
      {visible && ReactDOM.createPortal(
        <div
          className={cn(
            'fixed z-[200] px-2.5 py-1.5 text-xs font-medium text-white bg-notion-text dark:bg-dark-text dark:text-dark-bg rounded shadow-md pointer-events-none animate-fade-in whitespace-nowrap'
          )}
          style={{ top: pos.top, left: pos.left, transform: transformMap[placement] }}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  )
}
