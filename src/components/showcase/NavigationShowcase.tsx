import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { Tabs } from '@/components/ui/Tabs'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Home, FileText, Settings, Users, BarChart2 } from 'lucide-react'

const tabItems = [
  { id: 'overview', label: 'Overview', icon: <Home size={14} /> },
  { id: 'documents', label: 'Documents', icon: <FileText size={14} />, badge: 12 },
  { id: 'members', label: 'Members', icon: <Users size={14} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={14} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={14} /> },
]

export default function NavigationShowcase() {
  const [underlineTab, setUnderlineTab] = useState('overview')
  const [pillTab, setPillTab] = useState('overview')

  return (
    <div className="space-y-12">
      <PageHeader
        title="Navigation"
        description="Navigation components help users understand where they are and move between sections."
      />

      <Section title="Tabs — Underline" description="Classic tab navigation with an underline indicator.">
        <ComponentDemo centered={false} noPad>
          <div>
            <Tabs items={tabItems} activeId={underlineTab} onChange={setUnderlineTab} variant="underline" />
            <div className="p-6 text-sm text-notion-text-secondary dark:text-dark-text-secondary">
              Content for: <strong className="text-notion-text dark:text-dark-text">{tabItems.find(t => t.id === underlineTab)?.label}</strong>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Tabs — Pill" description="Pill-style tab navigation, ideal for compact sections.">
        <ComponentDemo centered={false} className="p-4">
          <Tabs items={tabItems.slice(0, 4)} activeId={pillTab} onChange={setPillTab} variant="pill" />
          <div className="mt-4 text-sm text-notion-text-secondary dark:text-dark-text-secondary">
            Active: <strong className="text-notion-text dark:text-dark-text">{tabItems.find(t => t.id === pillTab)?.label}</strong>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Breadcrumbs" description="Show location within a hierarchy.">
        <ComponentDemo centered={false} className="p-6 space-y-4">
          <Breadcrumbs items={[{ label: 'Home' }, { label: 'Projects' }, { label: 'Design System' }]} />
          <Breadcrumbs items={[
            { label: 'Dashboard', href: '#' },
            { label: 'Settings', href: '#' },
            { label: 'Billing' },
          ]} />
          <Breadcrumbs items={[
            { label: 'Workspace', href: '#' },
            { label: 'Teams', href: '#' },
            { label: 'Engineering', href: '#' },
            { label: 'Frontend' },
          ]} />
        </ComponentDemo>
      </Section>
    </div>
  )
}
