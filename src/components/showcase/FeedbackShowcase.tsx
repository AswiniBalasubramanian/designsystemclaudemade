import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { Alert } from '@/components/ui/Alert'
import { Progress } from '@/components/ui/Progress'
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard } from '@/components/ui/Skeleton'
import { Spinner } from '@/components/ui/Spinner'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function FeedbackShowcase() {
  const [alerts, setAlerts] = useState({ info: true, success: true, warning: true, danger: true })
  const { toast } = useToast()

  return (
    <div className="space-y-12">
      <PageHeader
        title="Feedback"
        description="Components that communicate system status, loading states, and user action outcomes."
      />

      <Section title="Alerts" description="Inline contextual messages. Click dismiss to hide.">
        <ComponentDemo centered={false} className="p-6 space-y-3">
          {alerts.info && <Alert variant="info" title="Info" onDismiss={() => setAlerts(a => ({ ...a, info: false }))}>Your session will expire in 30 minutes. Save your work.</Alert>}
          {alerts.success && <Alert variant="success" title="Success" onDismiss={() => setAlerts(a => ({ ...a, success: false }))}>Your changes have been saved successfully.</Alert>}
          {alerts.warning && <Alert variant="warning" title="Warning" onDismiss={() => setAlerts(a => ({ ...a, warning: false }))}>Your storage usage is at 85%. Consider upgrading your plan.</Alert>}
          {alerts.danger && <Alert variant="danger" title="Error" onDismiss={() => setAlerts(a => ({ ...a, danger: false }))}>Failed to load data. Please try again or contact support.</Alert>}
          {!Object.values(alerts).some(Boolean) && (
            <Button variant="secondary" onClick={() => setAlerts({ info: true, success: true, warning: true, danger: true })}>
              Reset alerts
            </Button>
          )}
        </ComponentDemo>
      </Section>

      <Section title="Progress Bars" description="Visual representation of task or process completion.">
        <ComponentDemo centered={false} className="p-6 space-y-5">
          <div>
            <div className="flex justify-between text-xs text-notion-text-secondary dark:text-dark-text-secondary mb-2">
              <span>Storage used</span><span>72%</span>
            </div>
            <Progress value={72} variant="default" />
          </div>
          <Progress value={100} variant="success" showLabel />
          <Progress value={45} variant="warning" showLabel />
          <Progress value={15} variant="danger" showLabel />
          <div>
            <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary mb-2">Small (size="sm")</div>
            <Progress value={60} size="sm" />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Skeletons" description="Loading placeholders that match the shape of content.">
        <ComponentDemo centered={false} className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <SkeletonAvatar size={40} />
            <div className="flex-1 space-y-2">
              <Skeleton height={14} className="w-1/3" />
              <Skeleton height={12} className="w-1/2" />
            </div>
          </div>
          <SkeletonText lines={4} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Spinners" description="Animated loading indicators in multiple sizes.">
        <ComponentDemo>
          <div className="flex items-center gap-6">
            <Spinner size={12} />
            <Spinner size={16} />
            <Spinner size={24} />
            <Spinner size={32} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Toast Notifications" description="Click the buttons to trigger toast notifications.">
        <ComponentDemo>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => toast({ title: 'Default toast', description: 'This is a default notification.' })}>Default</Button>
            <Button variant="secondary" onClick={() => toast({ variant: 'success', title: 'Saved!', description: 'Your changes have been saved successfully.' })}>Success</Button>
            <Button variant="secondary" onClick={() => toast({ variant: 'warning', title: 'Warning', description: 'Storage is running low.' })}>Warning</Button>
            <Button variant="secondary" onClick={() => toast({ variant: 'danger', title: 'Error', description: 'Something went wrong. Please try again.' })}>Danger</Button>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
