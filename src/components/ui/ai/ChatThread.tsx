import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { ChatMessage } from './ChatMessage'
import { ThinkingIndicator } from './ThinkingIndicator'
import { FeedbackBar } from './FeedbackBar'
import type { ChatMessageData } from './types'

interface ChatThreadProps {
  messages: ChatMessageData[]
  isThinking?: boolean
  className?: string
  onCopy?: (id: string) => void
  onRegenerate?: (id: string) => void
}

export function ChatThread({ messages, isThinking = false, className, onCopy, onRegenerate }: ChatThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  return (
    <div className={cn('flex flex-col gap-5 overflow-y-auto p-4', className)}>
      {messages.map(msg => (
        <ChatMessage
          key={msg.id}
          role={msg.role}
          content={msg.content}
          timestamp={msg.timestamp}
          userName={msg.userName}
          isStreaming={msg.isStreaming}
          actions={
            msg.role === 'assistant' && !msg.isStreaming ? (
              <FeedbackBar
                compact
                onCopy={() => onCopy?.(msg.id)}
                onRegenerate={onRegenerate ? () => onRegenerate(msg.id) : undefined}
              />
            ) : undefined
          }
        />
      ))}
      {isThinking && (
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-700 flex items-center justify-center">
            <span className="text-primary-600 dark:text-primary-400 text-xs">✦</span>
          </div>
          <div className="flex items-center py-2">
            <ThinkingIndicator variant="dots" />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
