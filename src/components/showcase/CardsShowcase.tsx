import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { Card, StatCard, FeatureCard } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Divider } from '@/components/ui/Divider'
import {
  Users, DollarSign, BarChart2, TrendingUp,
  Zap, Shield, Globe, Database, Plus, FileText,
} from 'lucide-react'

export default function CardsShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Cards"
        description="Cards group related content and actions. Use them to create scannable layouts."
      />

      <Section title="Stat Cards" description="Display key metrics with trend indicators.">
        <ComponentDemo centered={false} noPad>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4">
            <StatCard
              label="Total Revenue"
              value="$48,295"
              change="+12.5% from last month"
              trend="up"
              icon={<DollarSign size={18} />}
            />
            <StatCard
              label="Active Users"
              value="3,841"
              change="+8.2% from last week"
              trend="up"
              icon={<Users size={18} />}
            />
            <StatCard
              label="Conversion Rate"
              value="2.4%"
              change="-0.3% from last week"
              trend="down"
              icon={<BarChart2 size={18} />}
            />
            <StatCard
              label="Avg. Session"
              value="4m 32s"
              change="No change"
              trend="flat"
              icon={<TrendingUp size={18} />}
            />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Feature Cards" description="Highlight features or navigation options.">
        <ComponentDemo centered={false} className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FeatureCard
              icon={<Zap size={18} />}
              title="Fast Performance"
              description="Built with performance in mind. Sub-100ms interactions and optimized rendering."
            />
            <FeatureCard
              icon={<Shield size={18} />}
              title="Enterprise Security"
              description="SOC2 compliant with end-to-end encryption, SSO, and audit logs."
            />
            <FeatureCard
              icon={<Globe size={18} />}
              title="Global Scale"
              description="Deploy to 20+ regions worldwide with 99.99% uptime SLA guarantees."
            />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Content Cards" description="Generic card containers for structured content.">
        <ComponentDemo centered={false} className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <div className="flex items-start gap-3">
                <Avatar name="Alice Johnson" size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-notion-text dark:text-dark-text">Alice Johnson</span>
                    <Badge variant="success" size="sm" dot>Active</Badge>
                  </div>
                  <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mt-0.5">Product Designer · Admin</div>
                </div>
              </div>
              <Divider className="my-4" />
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mb-0.5">Projects</div>
                  <div className="font-medium text-notion-text dark:text-dark-text">14</div>
                </div>
                <div>
                  <div className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary mb-0.5">Tasks</div>
                  <div className="font-medium text-notion-text dark:text-dark-text">89</div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-semibold text-notion-text dark:text-dark-text">Recent Documents</div>
                <Button variant="ghost" size="sm" leftIcon={<Plus size={13} />}>New</Button>
              </div>
              <div className="space-y-1">
                {['Q4 Planning Doc', 'Design System Spec', 'API Documentation', 'User Research Report'].map(doc => (
                  <button key={doc} className="flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text dark:text-dark-text text-left transition-colors">
                    <FileText size={14} className="text-notion-text-secondary flex-shrink-0" />
                    {doc}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Empty State" description="Helpful messaging when no content exists yet.">
        <ComponentDemo>
          <div className="flex flex-col items-center text-center py-8 px-4 max-w-sm">
            <div className="w-16 h-16 bg-notion-bg-secondary dark:bg-dark-bg-secondary rounded-full flex items-center justify-center mb-4">
              <Database size={28} className="text-notion-text-tertiary dark:text-dark-text-tertiary" />
            </div>
            <h3 className="text-base font-semibold text-notion-text dark:text-dark-text mb-1">No data sources yet</h3>
            <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary mb-6 leading-relaxed">
              Connect your first data source to start building dashboards and reports.
            </p>
            <Button variant="primary" leftIcon={<Plus size={15} />}>Connect data source</Button>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
