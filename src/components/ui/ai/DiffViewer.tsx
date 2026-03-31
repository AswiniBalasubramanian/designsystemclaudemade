import { useState } from 'react'
import { cn } from '@/lib/utils'

type DiffToken = { text: string; type: 'same' | 'added' | 'removed' }

function lcs(a: string[], b: string[]): number[][] {
  const m = a.length, n = b.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  return dp
}

function computeDiff(original: string, revised: string): DiffToken[] {
  const origTokens = original.split(/(\s+)/)
  const revTokens  = revised.split(/(\s+)/)
  const dp = lcs(origTokens, revTokens)
  const result: DiffToken[] = []

  let i = origTokens.length, j = revTokens.length
  const ops: DiffToken[] = []

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && origTokens[i - 1] === revTokens[j - 1]) {
      ops.push({ text: origTokens[i - 1], type: 'same' })
      i--; j--
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      ops.push({ text: revTokens[j - 1], type: 'added' })
      j--
    } else {
      ops.push({ text: origTokens[i - 1], type: 'removed' })
      i--
    }
  }

  return ops.reverse().concat(result)
}

interface DiffViewerProps {
  original: string
  revised: string
  mode?: 'inline' | 'split'
  title?: string
  className?: string
}

function renderTokens(tokens: DiffToken[], show: 'all' | 'original' | 'revised') {
  return tokens.map((tok, i) => {
    if (tok.type === 'same') {
      return <span key={i}>{tok.text}</span>
    }
    if (tok.type === 'added') {
      if (show === 'original') return null
      return (
        <span key={i} className="bg-success-bg text-success-text rounded px-0.5">{tok.text}</span>
      )
    }
    // removed
    if (show === 'revised') return null
    return (
      <span key={i} className="bg-danger-bg text-danger-text line-through rounded px-0.5 opacity-75">{tok.text}</span>
    )
  })
}

export function DiffViewer({ original, revised, mode = 'inline', title, className }: DiffViewerProps) {
  const [currentMode, setCurrentMode] = useState<'inline' | 'split'>(mode)
  const tokens = computeDiff(original, revised)
  const added   = tokens.filter(t => t.type === 'added').length
  const removed = tokens.filter(t => t.type === 'removed').length

  return (
    <div className={cn('border border-notion-border dark:border-dark-border rounded-md overflow-hidden', className)}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-notion-bg-secondary dark:bg-dark-bg-secondary border-b border-notion-border dark:border-dark-border">
        <div className="flex items-center gap-3">
          {title && <span className="text-sm font-medium text-notion-text dark:text-dark-text">{title}</span>}
          <span className="text-xs text-success-text font-medium">+{added}</span>
          <span className="text-xs text-danger-text font-medium">−{removed}</span>
        </div>
        <div className="flex gap-1">
          {(['inline', 'split'] as const).map(m => (
            <button
              key={m}
              onClick={() => setCurrentMode(m)}
              className={cn(
                'px-2.5 py-1 text-xs rounded transition-colors capitalize',
                currentMode === m
                  ? 'bg-notion-bg-selected dark:bg-dark-bg-selected text-notion-text dark:text-dark-text font-medium'
                  : 'text-notion-text-secondary dark:text-dark-text-secondary hover:text-notion-text dark:hover:text-dark-text'
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {currentMode === 'inline' ? (
        <div className="p-4 text-sm leading-relaxed text-notion-text dark:text-dark-text font-mono bg-white dark:bg-dark-bg">
          {renderTokens(tokens, 'all')}
        </div>
      ) : (
        <div className="grid grid-cols-2 divide-x divide-notion-border dark:divide-dark-border">
          <div className="p-4 text-sm leading-relaxed text-notion-text dark:text-dark-text font-mono bg-white dark:bg-dark-bg">
            <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary mb-2 font-sans">Original</div>
            {renderTokens(tokens, 'original')}
          </div>
          <div className="p-4 text-sm leading-relaxed text-notion-text dark:text-dark-text font-mono bg-white dark:bg-dark-bg">
            <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary mb-2 font-sans">Revised</div>
            {renderTokens(tokens, 'revised')}
          </div>
        </div>
      )}
    </div>
  )
}
