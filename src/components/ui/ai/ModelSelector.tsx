import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { ChevronDown, ChevronUp, Zap, Scale, Brain } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ModelOption } from './types'

const DEFAULT_MODELS: ModelOption[] = [
  { id: 'gpt-4o',            name: 'GPT-4o',             provider: 'openai',    contextWindow: '128K', speed: 'powerful' },
  { id: 'gpt-4o-mini',       name: 'GPT-4o mini',        provider: 'openai',    contextWindow: '128K', speed: 'fast'     },
  { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet',  provider: 'anthropic', contextWindow: '200K', speed: 'balanced' },
  { id: 'claude-3-haiku',    name: 'Claude 3 Haiku',     provider: 'anthropic', contextWindow: '200K', speed: 'fast'     },
  { id: 'gemini-1-5-pro',    name: 'Gemini 1.5 Pro',     provider: 'google',    contextWindow: '1M',   speed: 'balanced' },
]

const providerBadge: Record<string, string> = {
  openai:    'bg-success-bg text-success-text',
  anthropic: 'bg-orange-bg text-orange-text',
  google:    'bg-info-bg text-info-text',
}

const providerLabel: Record<string, string> = {
  openai:    'OpenAI',
  anthropic: 'Anthropic',
  google:    'Google',
}

const speedIcon: Record<string, React.ReactNode> = {
  fast:     <Zap size={12} className="text-success" />,
  balanced: <Scale size={12} className="text-warning" />,
  powerful: <Brain size={12} className="text-primary-500" />,
}

const speedLabel: Record<string, string> = {
  fast: 'Fast', balanced: 'Balanced', powerful: 'Powerful',
}

export interface ModelSelectorProps {
  value: string
  onChange: (model: string) => void
  models?: ModelOption[]
  className?: string
}

export function ModelSelector({ value, onChange, models = DEFAULT_MODELS, className }: ModelSelectorProps) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const selected = models.find(m => m.id === value) ?? models[0]

  const openPanel = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setPos({ top: rect.bottom + window.scrollY + 4, left: rect.left + window.scrollX, width: Math.max(rect.width, 280) })
    }
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        onClick={() => open ? setOpen(false) : openPanel()}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 text-sm border border-notion-border dark:border-dark-border rounded bg-white dark:bg-dark-bg hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover transition-colors',
          'text-notion-text dark:text-dark-text',
          className
        )}
      >
        <span className={cn('text-xs px-1.5 py-0.5 rounded font-medium', providerBadge[selected.provider])}>
          {providerLabel[selected.provider]}
        </span>
        <span className="font-medium">{selected.name}</span>
        {open ? <ChevronUp size={14} className="ml-auto text-notion-text-secondary" /> : <ChevronDown size={14} className="ml-auto text-notion-text-secondary" />}
      </button>

      {open && ReactDOM.createPortal(
        <div
          ref={panelRef}
          className="fixed z-[150] bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md shadow-notion-float p-1 animate-fade-in"
          style={{ top: pos.top, left: pos.left, width: pos.width }}
        >
          {models.map(model => (
            <button
              key={model.id}
              onClick={() => { onChange(model.id); setOpen(false) }}
              className={cn(
                'flex items-center gap-3 w-full px-3 py-2 text-sm rounded-sm transition-colors text-left',
                model.id === value
                  ? 'bg-notion-bg-selected dark:bg-dark-bg-selected text-notion-text dark:text-dark-text'
                  : 'text-notion-text dark:text-dark-text hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover'
              )}
            >
              <span className={cn('text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0', providerBadge[model.provider])}>
                {providerLabel[model.provider]}
              </span>
              <span className="flex-1 font-medium truncate">{model.name}</span>
              <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary flex-shrink-0">{model.contextWindow}</span>
              <span className="flex items-center gap-1 text-xs text-notion-text-tertiary dark:text-dark-text-tertiary flex-shrink-0">
                {speedIcon[model.speed]}
                {speedLabel[model.speed]}
              </span>
            </button>
          ))}
        </div>,
        document.body
      )}
    </>
  )
}
