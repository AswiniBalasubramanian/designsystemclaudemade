import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  children: string
  language?: string
  className?: string
}

export function CodeBlock({ children, language = 'tsx', className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn('relative group', className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-notion-bg-secondary dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-t-md">
        <span className="text-xs font-medium text-notion-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text transition-colors"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="px-4 py-4 bg-notion-bg-secondary dark:bg-dark-bg text-sm font-mono text-notion-text dark:text-dark-text overflow-x-auto border border-t-0 border-notion-border dark:border-dark-border rounded-b-md leading-relaxed">
        <code>{children.trim()}</code>
      </pre>
    </div>
  )
}
