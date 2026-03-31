import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { ModelSelector } from '@/components/ui/ai/ModelSelector'
import { TokenUsage } from '@/components/ui/ai/TokenUsage'
import { InlineSuggestion } from '@/components/ui/ai/InlineSuggestion'
import { Card } from '@/components/ui/Card'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

const SUGGESTION_PAIRS = [
  { prefix: 'const result = await ', suggestion: 'fetchUser(userId)' },
  { prefix: 'function handle', suggestion: 'Click(event: MouseEvent) {' },
  { prefix: 'import React from ', suggestion: "'react'" },
]

const TEMP_DESCRIPTIONS: Record<number, string> = {
  0:   'Deterministic — exact same output every time',
  0.5: 'Focused — consistent, low variation',
  1:   'Balanced — natural variation (default)',
  1.5: 'Creative — more diverse outputs',
  2:   'Maximum creativity — highly varied and experimental',
}

function getTempDesc(value: number): string {
  const closest = Object.keys(TEMP_DESCRIPTIONS)
    .map(Number)
    .reduce((a, b) => Math.abs(b - value) < Math.abs(a - value) ? b : a)
  return TEMP_DESCRIPTIONS[closest]
}

export default function ControlsShowcase() {
  const [model, setModel] = useState('claude-3-5-sonnet')
  const [temp, setTemp] = useState(1)
  const [systemPrompt, setSystemPrompt] = useState('You are a helpful assistant specialized in B2B SaaS product design.')
  const [suggIdx, setSuggIdx] = useState(0)
  const [prefix, setPrefix] = useState(SUGGESTION_PAIRS[0].prefix)
  const { toast } = useToast()

  const currentSugg = SUGGESTION_PAIRS[suggIdx]

  const handleAccept = () => {
    setPrefix(currentSugg.prefix + currentSugg.suggestion)
    setSuggIdx(i => (i + 1) % SUGGESTION_PAIRS.length)
    toast({ variant: 'success', title: 'Suggestion accepted!', description: `Accepted: "${currentSugg.suggestion}"` })
    setTimeout(() => setPrefix(SUGGESTION_PAIRS[(suggIdx + 1) % SUGGESTION_PAIRS.length].prefix), 600)
  }

  const handleDismiss = () => {
    setSuggIdx(i => (i + 1) % SUGGESTION_PAIRS.length)
    setPrefix(SUGGESTION_PAIRS[(suggIdx + 1) % SUGGESTION_PAIRS.length].prefix)
  }

  return (
    <div className="space-y-12">
      <PageHeader
        title="Model Controls"
        description="UI components for configuring AI model parameters — model selection, temperature, token usage, and inline suggestions."
      />

      <Section title="Model Selector" description="Click to open the model picker.">
        <ComponentDemo>
          <div className="space-y-4 w-full max-w-sm">
            <ModelSelector value={model} onChange={setModel} />
            <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary p-3 bg-notion-bg-secondary dark:bg-dark-bg-secondary rounded-md">
              Selected: <strong className="text-notion-text dark:text-dark-text">{model}</strong>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Token Usage" description="Visual representation of context window consumption.">
        <ComponentDemo centered={false} className="p-6 space-y-4">
          <TokenUsage used={1200}  limit={8000}  label="8K context"  />
          <TokenUsage used={45000} limit={128000} label="128K context" breakdown={{ prompt: 32000, completion: 13000 }} />
          <TokenUsage used={105000} limit={128000} label="Near limit"  />
          <TokenUsage used={126800} limit={128000} label="Critical"   breakdown={{ prompt: 120000, completion: 6800 }} />
        </ComponentDemo>
      </Section>

      <Section title="Inline Suggestion" description="Focus the box, then press Tab to accept or Escape to dismiss.">
        <ComponentDemo centered={false} className="p-6 space-y-3">
          <InlineSuggestion
            prefix={prefix}
            suggestion={prefix === currentSugg.prefix ? currentSugg.suggestion : ''}
            onAccept={handleAccept}
            onDismiss={handleDismiss}
          />
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={handleAccept}>Accept (Tab)</Button>
            <Button variant="ghost" size="sm" onClick={handleDismiss}>Dismiss (Esc)</Button>
          </div>
          <p className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">Click the box and press Tab/Escape, or use the buttons above.</p>
        </ComponentDemo>
      </Section>

      <Section title="AI Settings Panel" description="A complete configuration panel assembled from individual controls.">
        <ComponentDemo centered={false} className="p-4">
          <Card className="max-w-md w-full space-y-5">
            <div>
              <div className="text-sm font-semibold text-notion-text dark:text-dark-text mb-3">AI Settings</div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-notion-text dark:text-dark-text">Model</label>
              <ModelSelector value={model} onChange={setModel} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-notion-text dark:text-dark-text">Temperature</label>
                <span className="text-sm font-mono text-primary-600 dark:text-primary-400">{temp.toFixed(1)}</span>
              </div>
              <input
                type="range" min={0} max={2} step={0.1}
                value={temp}
                onChange={e => setTemp(parseFloat(e.target.value))}
                className="w-full accent-primary-500"
              />
              <p className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{getTempDesc(temp)}</p>
            </div>

            <Textarea
              label="System Prompt"
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
              rows={3}
              resize="none"
              helperText="Instructions for the AI's behavior and persona."
            />

            <TokenUsage used={systemPrompt.length * 4} limit={2000} label="System prompt tokens" />

            <div className="flex justify-end gap-2 pt-1">
              <Button variant="ghost" size="sm">Reset defaults</Button>
              <Button variant="primary" size="sm">Save settings</Button>
            </div>
          </Card>
        </ComponentDemo>
      </Section>
    </div>
  )
}
