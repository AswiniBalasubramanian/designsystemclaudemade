import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { CodeBlock } from './CodeBlock'
import { PropsTable } from './PropsTable'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { Radio } from '@/components/ui/Radio'
import { Toggle } from '@/components/ui/Toggle'
import { SearchInput } from '@/components/ui/SearchInput'
import { Mail, Lock } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function InputShowcase() {
  const [radio, setRadio] = useState('option1')
  const [toggleOn, setToggleOn] = useState(false)

  return (
    <div className="space-y-12">
      <PageHeader
        title="Inputs"
        description="Form controls for collecting user input. All inputs support dark mode, error states, and disabled states."
      />

      <Section title="Text Input" description="Default, with adornments, error, and disabled states.">
        <ComponentDemo centered={false} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <Input label="Default" placeholder="Enter value..." />
            <Input label="With helper" placeholder="user@example.com" helperText="We'll never share your email." />
            <Input label="With error" placeholder="Enter value..." error="This field is required." defaultValue="bad input" />
            <Input label="Disabled" placeholder="Disabled input" disabled defaultValue="Cannot edit" />
            <Input label="Email" placeholder="you@example.com" leftAdornment={<Mail size={14} />} />
            <Input label="Password" type="password" placeholder="••••••••" leftAdornment={<Lock size={14} />} />
          </div>
        </ComponentDemo>
        <CodeBlock>{`<Input label="Email" placeholder="you@example.com" leftAdornment={<Mail size={14} />} />
<Input label="Error state" error="This field is required." />
<Input disabled defaultValue="Cannot edit" />`}</CodeBlock>
      </Section>

      <Section title="Textarea">
        <ComponentDemo centered={false} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <Textarea label="Description" placeholder="Write something..." rows={3} />
            <Textarea label="Notes" helperText="Max 500 characters" placeholder="Add notes..." rows={3} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Select">
        <ComponentDemo centered={false} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <Select
              label="Status"
              placeholder="Select status..."
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'pending', label: 'Pending' },
              ]}
            />
            <Select
              label="Priority"
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
                { value: 'critical', label: 'Critical', disabled: true },
              ]}
              defaultValue="medium"
            />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Checkbox">
        <ComponentDemo centered={false} className="p-6">
          <div className="space-y-3">
            <Checkbox label="Default unchecked" />
            <Checkbox label="Default checked" defaultChecked />
            <Checkbox label="With description" description="This option enables additional features." defaultChecked />
            <Checkbox label="Indeterminate state" indeterminate />
            <Checkbox label="Disabled" disabled />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Radio">
        <ComponentDemo centered={false} className="p-6">
          <div className="space-y-2">
            {['option1', 'option2', 'option3'].map(opt => (
              <Radio
                key={opt}
                name="radio-demo"
                label={opt === 'option1' ? 'Option One' : opt === 'option2' ? 'Option Two' : 'Option Three (disabled)'}
                description={opt === 'option1' ? 'This is the first option' : undefined}
                value={opt}
                checked={radio === opt}
                onChange={e => setRadio(e.target.value)}
                disabled={opt === 'option3'}
              />
            ))}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Toggle">
        <ComponentDemo centered={false} className="p-6">
          <div className="space-y-4">
            <Toggle label="Notifications" description="Receive email notifications" checked={toggleOn} onChange={e => setToggleOn(e.target.checked)} />
            <Toggle label="Small toggle" size="sm" defaultChecked />
            <Toggle label="Disabled" disabled />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Search Input">
        <ComponentDemo>
          <SearchInput placeholder="Search..." className="max-w-xs w-full" />
        </ComponentDemo>
        <CodeBlock>{`<SearchInput placeholder="Search..." onChange={(value) => console.log(value)} />`}</CodeBlock>
      </Section>

      <Section title="Complete Form Example">
        <ComponentDemo centered={false} className="p-6">
          <form className="max-w-md space-y-4" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-3">
              <Input label="First name" placeholder="Jane" required />
              <Input label="Last name" placeholder="Doe" required />
            </div>
            <Input label="Work email" type="email" placeholder="jane@company.com" leftAdornment={<Mail size={14} />} required />
            <Select label="Team size" placeholder="Select..." options={[
              { value: '1-10', label: '1–10' }, { value: '11-50', label: '11–50' },
              { value: '51-200', label: '51–200' }, { value: '200+', label: '200+' },
            ]} />
            <Textarea label="Message" placeholder="Tell us about your use case..." rows={3} />
            <Toggle label="Subscribe to updates" size="sm" />
            <div className="flex gap-2 pt-2">
              <Button type="submit" variant="primary" className="flex-1">Submit</Button>
              <Button type="button" variant="secondary">Cancel</Button>
            </div>
          </form>
        </ComponentDemo>
      </Section>

      <Section title="Input Props">
        <PropsTable rows={[
          { prop: 'label',          type: 'string',    default: '—',      description: 'Label above the input' },
          { prop: 'helperText',     type: 'string',    default: '—',      description: 'Helper text below input' },
          { prop: 'error',          type: 'string',    default: '—',      description: 'Error message (overrides helperText)' },
          { prop: 'leftAdornment',  type: 'ReactNode', default: '—',      description: 'Icon or element on the left' },
          { prop: 'rightAdornment', type: 'ReactNode', default: '—',      description: 'Icon or element on the right' },
        ]} />
      </Section>
    </div>
  )
}
