import { cn } from '@/lib/utils'
import { Sparkles } from 'lucide-react'
import type { ChatMessageData } from './types'

interface ChatMessageProps extends Omit<ChatMessageData, 'id'> {
  actions?: React.ReactNode
  className?: string
}

export function ChatMessage({ role, content, timestamp, userName, isStreaming, actions, className }: ChatMessageProps) {
  const isUser = role === 'user'

  if (isUser) {
    return (
      <div className={cn('flex justify-end', className)}>
        <div className="max-w-[75%] space-y-1">
          <div className="px-4 py-3 rounded-md bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 text-sm text-notion-text dark:text-dark-text leading-relaxed">
            {typeof content === 'string' ? (
              <span>
                {content}
                {isStreaming && <span className="animate-cursor-blink text-primary-400 ml-px">|</span>}
              </span>
            ) : content}
          </div>
          {timestamp && (
            <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary text-right">{timestamp}</div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={cn('flex gap-3', className)}>
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-700 flex items-center justify-center mt-0.5">
        <Sparkles size={13} className="text-primary-600 dark:text-primary-400" />
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        {userName && (
          <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary mb-1">{userName}</div>
        )}
        <div className="text-sm text-notion-text dark:text-dark-text leading-relaxed">
          {typeof content === 'string' ? (
            <span>
              {content}
              {isStreaming && <span className="animate-cursor-blink text-primary-400 ml-px">|</span>}
            </span>
          ) : content}
        </div>
        {timestamp && (
          <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">{timestamp}</div>
        )}
        {actions && <div className="pt-1">{actions}</div>}
      </div>
    </div>
  )
}
