import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { Divider } from '@/components/ui/Divider'

const typeScale = [
  { name: 'text-3xl', size: '24px', lineHeight: '32px', class: 'text-3xl', sample: 'The quick brown fox' },
  { name: 'text-2xl', size: '20px', lineHeight: '28px', class: 'text-2xl', sample: 'The quick brown fox jumps' },
  { name: 'text-xl',  size: '18px', lineHeight: '28px', class: 'text-xl',  sample: 'The quick brown fox jumps over' },
  { name: 'text-lg',  size: '16px', lineHeight: '24px', class: 'text-lg',  sample: 'The quick brown fox jumps over the lazy dog' },
  { name: 'text-md',  size: '15px', lineHeight: '24px', class: 'text-md',  sample: 'The quick brown fox jumps over the lazy dog.' },
  { name: 'text-base',size: '14px', lineHeight: '20px', class: 'text-base',sample: 'The quick brown fox jumps over the lazy dog and leaps over...' },
  { name: 'text-sm',  size: '13px', lineHeight: '20px', class: 'text-sm',  sample: 'The quick brown fox jumps over the lazy dog and then leaps gracefully' },
  { name: 'text-xs',  size: '12px', lineHeight: '16px', class: 'text-xs',  sample: 'The quick brown fox jumps over the lazy dog and then leaps gracefully over the fence' },
]

const weights = [
  { name: 'Regular', class: 'font-normal',   weight: '400' },
  { name: 'Medium',  class: 'font-medium',   weight: '500' },
  { name: 'Semibold',class: 'font-semibold', weight: '600' },
  { name: 'Bold',    class: 'font-bold',     weight: '700' },
]

export default function TypographyShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Typography"
        description="Inter is used throughout the design system. The type scale is based on a modular progression optimized for dense B2B interfaces."
      />

      <Section title="Type Scale">
        <div className="space-y-1">
          {typeScale.map((t, i) => (
            <div key={t.name}>
              <div className="flex items-baseline gap-6 py-3">
                <div className="w-24 flex-shrink-0 text-right">
                  <code className="text-xs text-notion-text-secondary bg-notion-bg-secondary px-1.5 py-0.5 rounded">{t.name}</code>
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`${t.class} text-notion-text dark:text-dark-text truncate block`}>{t.sample}</span>
                </div>
                <div className="w-28 flex-shrink-0 text-right hidden sm:block">
                  <span className="text-xs text-notion-text-tertiary">{t.size} / {t.lineHeight}</span>
                </div>
              </div>
              {i < typeScale.length - 1 && <Divider />}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Font Weights" description="All weights available in Inter.">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {weights.map(w => (
            <div key={w.name} className="p-4 border border-notion-border dark:border-dark-border rounded-md">
              <div className={`text-lg ${w.class} text-notion-text dark:text-dark-text mb-2`}>Ag</div>
              <div className="text-sm text-notion-text dark:text-dark-text font-medium">{w.name}</div>
              <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{w.weight}</div>
              <code className="text-xs text-notion-text-tertiary">{w.class}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Heading Hierarchy" description="Recommended heading structure for page layouts.">
        <div className="p-6 border border-notion-border dark:border-dark-border rounded-md space-y-4 bg-white dark:bg-dark-bg">
          <div>
            <span className="text-xs text-notion-text-tertiary mb-1 block">H1 · text-3xl font-semibold</span>
            <h1 className="text-3xl font-semibold text-notion-text dark:text-dark-text">Page Title</h1>
          </div>
          <div>
            <span className="text-xs text-notion-text-tertiary mb-1 block">H2 · text-2xl font-semibold</span>
            <h2 className="text-2xl font-semibold text-notion-text dark:text-dark-text">Section Title</h2>
          </div>
          <div>
            <span className="text-xs text-notion-text-tertiary mb-1 block">H3 · text-xl font-semibold</span>
            <h3 className="text-xl font-semibold text-notion-text dark:text-dark-text">Subsection Title</h3>
          </div>
          <div>
            <span className="text-xs text-notion-text-tertiary mb-1 block">Body · text-base text-notion-text-secondary</span>
            <p className="text-base text-notion-text-secondary dark:text-dark-text-secondary leading-relaxed">Body text used for descriptions, paragraphs, and explanatory content throughout the interface. Optimized for readability at smaller sizes.</p>
          </div>
          <div>
            <span className="text-xs text-notion-text-tertiary mb-1 block">Caption · text-xs text-notion-text-tertiary</span>
            <p className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">Caption text for labels, helper text, and secondary metadata.</p>
          </div>
        </div>
      </Section>

      <Section title="Monospace" description="Used for code, IDs, and technical data.">
        <div className="p-4 bg-notion-bg-secondary dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md">
          <code className="text-sm font-mono text-notion-text dark:text-dark-text">
            const greeting = "Hello, World!"
          </code>
        </div>
      </Section>
    </div>
  )
}
