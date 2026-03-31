import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { ThinkingIndicator } from '@/components/ui/ai/ThinkingIndicator'
import { SkeletonText, SkeletonAvatar } from '@/components/ui/Skeleton'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { AIBadge } from '@/components/ui/ai/AIBadge'
import { MessageSquare, RefreshCw, Zap, AlertTriangle, Wifi } from 'lucide-react'

const EXAMPLE_PROMPTS = [
  'Summarize this document for me',
  'Help me write a product brief',
  'Explain this code snippet',
  'Generate 5 marketing headlines',
]

export default function AIStatesShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="AI States"
        description="Loading indicators, error states, and empty states specific to AI-powered interfaces."
      />

      <Section title="Thinking Indicators" description="Show when the AI is processing.">
        <ComponentDemo>
          <div className="flex flex-col gap-5 w-full">
            <div className="flex items-center gap-8">
              <div className="space-y-1 text-center">
                <ThinkingIndicator variant="dots" />
                <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mt-2">dots</div>
              </div>
              <div className="space-y-1 text-center">
                <ThinkingIndicator variant="text" />
                <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mt-2">text</div>
              </div>
              <div className="space-y-1 text-center">
                <ThinkingIndicator variant="text" label="Analyzing" />
                <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mt-2">custom label</div>
              </div>
              <div className="space-y-1 text-center">
                <ThinkingIndicator variant="text" label="Generating" />
                <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mt-2">generating</div>
              </div>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Loading Skeleton" description="Placeholder while AI response loads.">
        <ComponentDemo centered={false} className="p-6">
          <div className="flex gap-3 max-w-lg">
            <SkeletonAvatar size={28} />
            <div className="flex-1 space-y-2 pt-1">
              <SkeletonText lines={3} />
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Error States" description="AI-specific error messages with recovery actions.">
        <ComponentDemo centered={false} className="p-4 space-y-3">
          <Alert variant="warning" title="Rate limit reached" icon={<Zap size={16} />}>
            You've reached the hourly request limit. Resets in 12 minutes.
            <div className="mt-2">
              <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={13} />}>Try again later</Button>
            </div>
          </Alert>
          <Alert variant="danger" title="Content filtered" icon={<AlertTriangle size={16} />}>
            This request was blocked by content safety filters. Try rephrasing your message.
          </Alert>
          <Alert variant="danger" title="Connection lost" icon={<Wifi size={16} />}>
            Lost connection to AI service. Your message was not sent.
            <div className="mt-2">
              <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={13} />}>Retry</Button>
            </div>
          </Alert>
          <Alert variant="warning" title="Context window exceeded">
            The conversation is too long. Please start a new chat or remove some messages.
          </Alert>
        </ComponentDemo>
      </Section>

      <Section title="Empty / Welcome State" description="First-run experience with example prompts.">
        <ComponentDemo>
          <div className="flex flex-col items-center text-center py-4 px-4 max-w-sm">
            <div className="w-14 h-14 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 flex items-center justify-center mb-4">
              <MessageSquare size={24} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              <h3 className="text-lg font-semibold text-notion-text dark:text-dark-text">How can I help you?</h3>
              <AIBadge variant="compact" />
            </div>
            <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary mb-6">
              Ask me anything — I can write, analyze, code, and more.
            </p>
            <div className="flex flex-col gap-2 w-full">
              {EXAMPLE_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  className="px-4 py-2.5 text-sm text-left border border-notion-border dark:border-dark-border rounded-md hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover hover:border-primary-300 dark:hover:border-primary-700 text-notion-text dark:text-dark-text transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
