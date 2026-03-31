import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SourceCardProps {
  title: string
  url?: string
  description?: string
  favicon?: string
  index?: number
  className?: string
}

function extractDomain(url: string): string {
  try { return new URL(url).hostname.replace('www.', '') }
  catch { return url }
}

export function SourceCard({ title, url, description, favicon, index, className }: SourceCardProps) {
  const [faviconError, setFaviconError] = useState(false)

  const content = (
    <div className={cn(
      'flex gap-3 p-3 rounded-md border border-notion-border dark:border-dark-border bg-white dark:bg-dark-bg-secondary text-left',
      url && 'hover:border-notion-border-dark dark:hover:border-dark-border-dark hover:shadow-sm transition-all cursor-pointer',
      className
    )}>
      {index !== undefined && (
        <div className="flex-shrink-0 w-5 h-5 rounded bg-notion-bg-selected dark:bg-dark-bg-selected flex items-center justify-center text-xs font-mono text-notion-text-secondary dark:text-dark-text-secondary">
          {index}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          {favicon && !faviconError && (
            <img
              src={favicon}
              alt=""
              width={14}
              height={14}
              className="flex-shrink-0"
              onError={() => setFaviconError(true)}
            />
          )}
          {url && (
            <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary truncate">{extractDomain(url)}</span>
          )}
          {url && <ExternalLink size={11} className="flex-shrink-0 text-notion-text-tertiary dark:text-dark-text-tertiary ml-auto" />}
        </div>
        <div className="text-sm font-medium text-notion-text dark:text-dark-text truncate">{title}</div>
        {description && (
          <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mt-0.5 line-clamp-2">{description}</div>
        )}
      </div>
    </div>
  )

  if (url) {
    return <a href={url} target="_blank" rel="noopener noreferrer" className="block">{content}</a>
  }
  return content
}
