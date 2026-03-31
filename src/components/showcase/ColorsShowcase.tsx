import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ColorSwatch } from './ColorSwatch'
import { colors } from '@/tokens/tokens'

const primaryScale = [
  { name: 'primary-50',  value: colors.primaryScale[50],  tw: 'bg-primary-50' },
  { name: 'primary-100', value: colors.primaryScale[100], tw: 'bg-primary-100' },
  { name: 'primary-200', value: colors.primaryScale[200], tw: 'bg-primary-200' },
  { name: 'primary-300', value: colors.primaryScale[300], tw: 'bg-primary-300' },
  { name: 'primary-400', value: colors.primaryScale[400], tw: 'bg-primary-400' },
  { name: 'primary-500', value: colors.primaryScale[500], tw: 'bg-primary-500' },
  { name: 'primary-600', value: colors.primaryScale[600], tw: 'bg-primary-600' },
  { name: 'primary-700', value: colors.primaryScale[700], tw: 'bg-primary-700' },
  { name: 'primary-800', value: colors.primaryScale[800], tw: 'bg-primary-800' },
  { name: 'primary-900', value: colors.primaryScale[900], tw: 'bg-primary-900' },
]

const notionNeutrals = [
  { name: 'notion-bg',            value: '#FFFFFF',  tw: 'bg-notion-bg' },
  { name: 'notion-bg-secondary',  value: '#F7F6F3',  tw: 'bg-notion-bg-secondary' },
  { name: 'notion-bg-hover',      value: '#EFEFEF',  tw: 'bg-notion-bg-hover' },
  { name: 'notion-bg-selected',   value: '#E9E9E7',  tw: 'bg-notion-bg-selected' },
  { name: 'notion-border',        value: '#E3E2E0',  tw: 'bg-notion-border' },
  { name: 'notion-border-dark',   value: '#C7C5C2',  tw: 'bg-notion-border-dark' },
  { name: 'notion-placeholder',   value: '#B3B0AD',  tw: 'bg-notion-placeholder' },
  { name: 'notion-text-tertiary', value: '#ACABA8',  tw: 'bg-notion-text-tertiary' },
  { name: 'notion-text-secondary',value: '#787774',  tw: 'bg-notion-text-secondary' },
  { name: 'notion-text',          value: '#37352F',  tw: 'bg-notion-text' },
]

const semanticColors = [
  { group: 'Success', items: [
    { name: 'success-bg',     value: colors.semantic.success.bg,     tw: 'bg-success-bg' },
    { name: 'success-border', value: colors.semantic.success.border, tw: 'bg-success-border' },
    { name: 'success',        value: colors.semantic.success.text,   tw: 'bg-success' },
  ]},
  { group: 'Warning', items: [
    { name: 'warning-bg',     value: colors.semantic.warning.bg,     tw: 'bg-warning-bg' },
    { name: 'warning-border', value: colors.semantic.warning.border, tw: 'bg-warning-border' },
    { name: 'warning',        value: colors.semantic.warning.text,   tw: 'bg-warning' },
  ]},
  { group: 'Danger', items: [
    { name: 'danger-bg',     value: colors.semantic.danger.bg,     tw: 'bg-danger-bg' },
    { name: 'danger-border', value: colors.semantic.danger.border, tw: 'bg-danger-border' },
    { name: 'danger',        value: colors.semantic.danger.text,   tw: 'bg-danger' },
  ]},
  { group: 'Orange', items: [
    { name: 'orange-bg',     value: colors.semantic.orange.bg,     tw: 'bg-orange-bg' },
    { name: 'orange-border', value: colors.semantic.orange.border, tw: 'bg-orange-border' },
    { name: 'orange',        value: colors.semantic.orange.text,   tw: 'bg-orange' },
  ]},
]

export default function ColorsShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Colors"
        description="The color system is designed for clarity and accessibility. Click any swatch to copy its hex value."
      />

      <Section title="Primary Blue" description="Used for primary actions, links, and focus states.">
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {primaryScale.map(s => <ColorSwatch key={s.name} {...s} tailwindClass={s.tw} small />)}
        </div>
      </Section>

      <Section title="Notion Neutrals" description="The core gray palette that defines the Notion aesthetic.">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {notionNeutrals.map(s => <ColorSwatch key={s.name} {...s} tailwindClass={s.tw} small />)}
        </div>
      </Section>

      <Section title="Semantic Colors" description="Used for feedback states: success, warning, danger, and accent.">
        <div className="space-y-4">
          {semanticColors.map(group => (
            <div key={group.group}>
              <div className="text-xs font-semibold text-notion-text-secondary uppercase tracking-wider mb-2">{group.group}</div>
              <div className="grid grid-cols-3 gap-2">
                {group.items.map(s => <ColorSwatch key={s.name} {...s} tailwindClass={s.tw} small />)}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
