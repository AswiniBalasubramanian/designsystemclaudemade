import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export interface StreamingTextProps {
  text: string
  speed?: number
  onDone?: () => void
  cursor?: boolean
  className?: string
}

export function StreamingText({ text, speed = 30, onDone, cursor = true, className }: StreamingTextProps) {
  const [displayIndex, setDisplayIndex] = useState(0)

  // Reset when text changes
  useEffect(() => {
    setDisplayIndex(0)
  }, [text])

  // Self-scheduling timeout
  useEffect(() => {
    if (displayIndex >= text.length) {
      onDone?.()
      return
    }
    const id = setTimeout(() => setDisplayIndex(i => i + 1), speed)
    return () => clearTimeout(id)
  }, [displayIndex, text, speed, onDone])

  const isDone = displayIndex >= text.length

  return (
    <span className={cn('whitespace-pre-wrap', className)}>
      {text.slice(0, displayIndex)}
      {cursor && !isDone && (
        <span className="animate-cursor-blink text-primary-500 font-normal ml-px">|</span>
      )}
    </span>
  )
}
