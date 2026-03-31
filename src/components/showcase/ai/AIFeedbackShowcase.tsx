import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { FeedbackBar } from '@/components/ui/ai/FeedbackBar'
import { ConfidenceMeter } from '@/components/ui/ai/ConfidenceMeter'
import { AIBadge } from '@/components/ui/ai/AIBadge'
import { useToast } from '@/components/ui/Toast'
import { Sparkles } from 'lucide-react'

const CONFIDENCE_VALUES = [30, 65, 92]

export default function AIFeedbackShowcase() {
  const { toast } = useToast()

  return (
    <div className="space-y-12">
      <PageHeader
        title="Feedback & Actions"
        description="Components for collecting user feedback on AI responses, showing confidence, and marking AI-generated content."
      />

      <Section title="Feedback Bar" description="Thumbs up/down, copy, regenerate, and report actions. Try clicking each button.">
        <ComponentDemo className="flex-col gap-6 items-start">
          <div className="w-full space-y-4">
            <div>
              <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mb-2">All actions</div>
              <FeedbackBar
                onCopy={() => toast({ variant: 'success', title: 'Copied!', description: 'Response copied to clipboard.' })}
                onThumbsUp={() => toast({ variant: 'success', title: 'Thanks!', description: 'Positive feedback recorded.' })}
                onThumbsDown={() => toast({ variant: 'default', title: 'Got it', description: 'We\'ll use this to improve.' })}
                onRegenerate={() => toast({ title: 'Regenerating…', description: 'Generating a new response.' })}
                onReport={() => toast({ variant: 'warning', title: 'Reported', description: 'This response has been flagged.' })}
              />
            </div>
            <div>
              <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mb-2">Compact mode</div>
              <FeedbackBar compact onCopy={() => {}} onThumbsUp={() => {}} onThumbsDown={() => {}} onRegenerate={() => {}} />
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Confidence Meter" description="Three variants showing the AI's confidence in its response.">
        <ComponentDemo centered={false} className="p-6">
          <div className="space-y-6">
            {CONFIDENCE_VALUES.map(val => (
              <div key={val} className="space-y-3">
                <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">{val}% confidence</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <ConfidenceMeter value={val} variant="bar"   label="Bar variant"   />
                  <ConfidenceMeter value={val} variant="badge" label="Badge variant" />
                  <ConfidenceMeter value={val} variant="ring"  label="Ring variant"  />
                </div>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="AI Badge" description="Mark AI-generated content to maintain transparency.">
        <ComponentDemo>
          <div className="flex flex-wrap items-center gap-4">
            <div className="space-y-1 text-center">
              <AIBadge variant="default" />
              <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">default</div>
            </div>
            <div className="space-y-1 text-center">
              <AIBadge variant="pill" />
              <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">pill</div>
            </div>
            <div className="space-y-1 text-center">
              <AIBadge variant="compact" />
              <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">compact</div>
            </div>
            <div className="space-y-1 text-center">
              <AIBadge variant="pill" label="AI Summary" />
              <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">custom label</div>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Combined Pattern" description="A complete AI response card with all feedback components.">
        <ComponentDemo centered={false} className="p-4">
          <div className="max-w-lg border border-notion-border dark:border-dark-border rounded-md overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-notion-bg-secondary dark:bg-dark-bg-secondary border-b border-notion-border dark:border-dark-border">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-primary-600 dark:text-primary-400" />
                <span className="text-xs font-semibold text-notion-text dark:text-dark-text">AI Summary</span>
                <AIBadge variant="compact" />
              </div>
              <ConfidenceMeter value={87} variant="badge" />
            </div>
            <div className="px-4 py-4 text-sm text-notion-text dark:text-dark-text leading-relaxed">
              The design system includes 20 core components built with Notion's visual language — clean typography, subtle borders, and a muted color palette that prioritizes content over chrome.
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-notion-border dark:border-dark-border">
              <FeedbackBar compact onCopy={() => {}} onThumbsUp={() => {}} onThumbsDown={() => {}} onRegenerate={() => {}} />
              <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">Claude 3.5 Sonnet</span>
            </div>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
