import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'

const spacingScale = [
  { name: '1',  px: 4,  tw: 'p-1',  label: '4px' },
  { name: '2',  px: 8,  tw: 'p-2',  label: '8px' },
  { name: '3',  px: 12, tw: 'p-3',  label: '12px' },
  { name: '4',  px: 16, tw: 'p-4',  label: '16px' },
  { name: '5',  px: 20, tw: 'p-5',  label: '20px' },
  { name: '6',  px: 24, tw: 'p-6',  label: '24px' },
  { name: '8',  px: 32, tw: 'p-8',  label: '32px' },
  { name: '10', px: 40, tw: 'p-10', label: '40px' },
  { name: '12', px: 48, tw: 'p-12', label: '48px' },
  { name: '16', px: 64, tw: 'p-16', label: '64px' },
]

const radii = [
  { name: 'rounded-sm', value: '3px',    class: 'rounded-sm' },
  { name: 'rounded',    value: '6px',    class: 'rounded' },
  { name: 'rounded-md', value: '8px',    class: 'rounded-md' },
  { name: 'rounded-lg', value: '12px',   class: 'rounded-lg' },
  { name: 'rounded-full',value: '9999px',class: 'rounded-full' },
]

const shadowScale = [
  { name: 'shadow-sm',           label: 'Small',  class: 'shadow-sm' },
  { name: 'shadow-md',           label: 'Medium', class: 'shadow-md' },
  { name: 'shadow-lg',           label: 'Large',  class: 'shadow-lg' },
  { name: 'shadow-notion-float', label: 'Float',  class: 'shadow-notion-float' },
  { name: 'shadow-notion-modal', label: 'Modal',  class: 'shadow-notion-modal' },
]

export default function SpacingShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Spacing"
        description="All spacing uses a 4px base unit. Consistent spacing creates visual rhythm and hierarchy."
      />

      <Section title="Spacing Scale" description="Visual ruler showing each spacing value.">
        <div className="space-y-2 p-4 bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded-md">
          {spacingScale.map(s => (
            <div key={s.name} className="flex items-center gap-4">
              <div className="w-16 text-right flex-shrink-0">
                <code className="text-xs text-notion-text-secondary font-mono">{s.label}</code>
              </div>
              <div
                className="h-6 bg-primary-200 dark:bg-primary-800 rounded-sm flex-shrink-0"
                style={{ width: s.px }}
              />
              <code className="text-xs text-notion-text-tertiary">{s.tw}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Border Radius" description="Subtle radii that maintain the clean Notion aesthetic.">
        <div className="flex flex-wrap gap-4">
          {radii.map(r => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div
                className={`w-16 h-16 bg-primary-100 dark:bg-primary-900 border-2 border-primary-500 ${r.class}`}
              />
              <div className="text-center">
                <div className="text-xs font-medium text-notion-text dark:text-dark-text">{r.name}</div>
                <div className="text-xs text-notion-text-tertiary">{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Shadows" description="Three levels of elevation plus Notion-specific variants.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {shadowScale.map(s => (
            <div key={s.name} className="flex flex-col gap-2">
              <div className={`h-20 bg-white dark:bg-dark-bg-secondary rounded-md ${s.class}`} />
              <div>
                <div className="text-sm font-medium text-notion-text dark:text-dark-text">{s.label}</div>
                <code className="text-xs text-notion-text-tertiary">{s.name}</code>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
