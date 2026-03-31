import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { SourceCard } from '@/components/ui/ai/SourceCard'

const SOURCES = [
  {
    index: 1, title: 'Designing AI Interfaces — Nielsen Norman Group',
    url: 'https://www.nngroup.com/articles/ai-chat-interfaces/',
    description: 'Best practices for creating conversational AI interfaces that are transparent, useful, and trustworthy.',
    favicon: 'https://www.nngroup.com/favicon.ico',
  },
  {
    index: 2, title: 'Attention Is All You Need',
    url: 'https://arxiv.org/abs/1706.03762',
    description: 'The original Transformer paper introducing the self-attention mechanism that underlies modern LLMs.',
  },
  {
    index: 3, title: 'Human-AI Interaction Guidelines',
    url: 'https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/',
    description: 'Microsoft Research guidelines covering 18 principles for human-AI interaction design.',
    favicon: 'https://www.microsoft.com/favicon.ico',
  },
  {
    index: 4, title: 'Internal Design Specification (no link)',
    description: 'Proprietary AI UX guidelines — not publicly accessible.',
  },
]

export default function SourcesShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Sources & Citations"
        description="Components for attributing AI-generated content to source materials."
      />

      <Section title="Source Cards" description="Click cards with URLs to open the source. Card 4 has no URL — it's non-clickable.">
        <ComponentDemo centered={false} className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SOURCES.map(s => (
              <SourceCard key={s.index} {...s} />
            ))}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Inline Citations" description="Superscript citation markers in prose, with a source list below.">
        <ComponentDemo centered={false} className="p-6 space-y-4">
          <p className="text-sm text-notion-text dark:text-dark-text leading-relaxed">
            Large language models have fundamentally changed how we build software
            <sup className="text-primary-600 dark:text-primary-400 font-semibold cursor-pointer hover:underline ml-0.5">[1]</sup>.
            The Transformer architecture introduced in 2017
            <sup className="text-primary-600 dark:text-primary-400 font-semibold cursor-pointer hover:underline ml-0.5">[2]</sup>
            {' '}enabled models to process entire sequences in parallel, dramatically improving training efficiency. Modern interface guidelines
            <sup className="text-primary-600 dark:text-primary-400 font-semibold cursor-pointer hover:underline ml-0.5">[3]</sup>
            {' '}recommend always exposing sources to build user trust.
          </p>
          <div className="border-t border-notion-border dark:border-dark-border pt-4">
            <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary uppercase tracking-wider mb-3">Sources</div>
            <div className="space-y-2">
              {SOURCES.slice(0, 3).map(s => <SourceCard key={s.index} {...s} />)}
            </div>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
