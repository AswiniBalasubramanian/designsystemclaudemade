import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { CodeBlock } from './CodeBlock'
import { PropsTable } from './PropsTable'
import { Button } from '@/components/ui/Button'
import { Plus, Download, ArrowRight, Trash2 } from 'lucide-react'

export default function ButtonShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Buttons"
        description="Buttons trigger actions. Choose the variant that matches the importance and context of the action."
      />

      <Section title="Variants" description="Four variants for different action importance levels.">
        <ComponentDemo>
          <div className="flex items-center gap-3 flex-wrap">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </ComponentDemo>
        <CodeBlock>{`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`}</CodeBlock>
      </Section>

      <Section title="Sizes" description="Three sizes to fit different density needs.">
        <ComponentDemo>
          <div className="flex items-end gap-3 flex-wrap">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </ComponentDemo>
        <CodeBlock>{`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}</CodeBlock>
      </Section>

      <Section title="States" description="Loading and disabled states.">
        <ComponentDemo>
          <div className="flex items-center gap-3 flex-wrap">
            <Button variant="primary">Default</Button>
            <Button variant="primary" loading>Loading</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="secondary" loading>Loading</Button>
            <Button variant="secondary" disabled>Disabled</Button>
          </div>
        </ComponentDemo>
        <CodeBlock>{`<Button loading>Loading</Button>
<Button disabled>Disabled</Button>`}</CodeBlock>
      </Section>

      <Section title="With Icons">
        <ComponentDemo>
          <div className="flex items-center gap-3 flex-wrap">
            <Button variant="primary" leftIcon={<Plus size={15} />}>New Item</Button>
            <Button variant="secondary" leftIcon={<Download size={15} />}>Export</Button>
            <Button variant="ghost" rightIcon={<ArrowRight size={15} />}>Learn more</Button>
            <Button variant="danger" leftIcon={<Trash2 size={15} />}>Delete</Button>
          </div>
        </ComponentDemo>
        <CodeBlock>{`<Button variant="primary" leftIcon={<Plus size={15} />}>New Item</Button>
<Button variant="secondary" leftIcon={<Download size={15} />}>Export</Button>
<Button variant="ghost" rightIcon={<ArrowRight size={15} />}>Learn more</Button>`}</CodeBlock>
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { prop: 'variant',   type: "'primary' | 'secondary' | 'ghost' | 'danger'", default: "'primary'", description: 'Visual style' },
          { prop: 'size',      type: "'sm' | 'md' | 'lg'",                           default: "'md'",       description: 'Height and padding' },
          { prop: 'loading',   type: 'boolean',                                       default: 'false',      description: 'Show spinner, disable interaction' },
          { prop: 'leftIcon',  type: 'ReactNode',                                     default: '—',          description: 'Icon before label' },
          { prop: 'rightIcon', type: 'ReactNode',                                     default: '—',          description: 'Icon after label' },
          { prop: 'disabled',  type: 'boolean',                                       default: 'false',      description: 'Disable interaction' },
        ]} />
      </Section>
    </div>
  )
}
