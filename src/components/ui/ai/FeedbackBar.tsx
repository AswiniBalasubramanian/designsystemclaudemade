import { useState } from 'react'
import { ThumbsUp, ThumbsDown, Copy, Check, RefreshCw, Flag } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FeedbackBarProps {
  onCopy?: () => void
  onThumbsUp?: () => void
  onThumbsDown?: () => void
  onRegenerate?: () => void
  onReport?: () => void
  compact?: boolean
  className?: string
}

export function FeedbackBar({
  onCopy,
  onThumbsUp,
  onThumbsDown,
  onRegenerate,
  onReport,
  compact = false,
  className,
}: FeedbackBarProps) {
  const [thumbUp, setThumbUp]     = useState(false)
  const [thumbDown, setThumbDown] = useState(false)
  const [copied, setCopied]       = useState(false)

  const handleCopy = () => {
    onCopy?.()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleThumbUp = () => {
    setThumbUp(v => !v)
    setThumbDown(false)
    onThumbsUp?.()
  }

  const handleThumbDown = () => {
    setThumbDown(v => !v)
    setThumbUp(false)
    onThumbsDown?.()
  }

  const btn = cn(
    'flex items-center justify-center rounded transition-colors',
    compact ? 'p-1' : 'p-1.5',
    'text-notion-text-tertiary dark:text-dark-text-tertiary hover:text-notion-text dark:hover:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover'
  )

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      <button onClick={handleCopy} className={btn} title="Copy">
        {copied ? <Check size={compact ? 13 : 14} className="text-success" /> : <Copy size={compact ? 13 : 14} />}
      </button>
      <button
        onClick={handleThumbUp}
        className={cn(btn, thumbUp && 'text-primary-600 dark:text-primary-400')}
        title="Good response"
      >
        <ThumbsUp size={compact ? 13 : 14} fill={thumbUp ? 'currentColor' : 'none'} />
      </button>
      <button
        onClick={handleThumbDown}
        className={cn(btn, thumbDown && 'text-danger')}
        title="Bad response"
      >
        <ThumbsDown size={compact ? 13 : 14} fill={thumbDown ? 'currentColor' : 'none'} />
      </button>
      {onRegenerate && (
        <button onClick={onRegenerate} className={btn} title="Regenerate">
          <RefreshCw size={compact ? 13 : 14} />
        </button>
      )}
      {onReport && (
        <button onClick={onReport} className={cn(btn, 'hover:text-danger')} title="Report">
          <Flag size={compact ? 13 : 14} />
        </button>
      )}
    </div>
  )
}
