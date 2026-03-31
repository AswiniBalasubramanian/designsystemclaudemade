import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { CodeBlock } from '@/components/showcase/CodeBlock'
import { PromptInput } from '@/components/ui/ai/PromptInput'
import { Badge } from '@/components/ui/Badge'

export default function PromptShowcase() {
  const [submitted, setSubmitted] = useState<string[]>([])
  const [model, setModel] = useState('claude-3-5-sonnet')

  const handleSubmit = (val: string) => {
    setSubmitted(prev => [val, ...prev].slice(0, 3))
  }

  return (
    <div className="space-y-12">
      <PageHeader
        title="Prompt Input"
        description="A full-featured prompt input bar for AI chat interfaces. Supports model selection, file attachments, and keyboard shortcuts."
      />

      <Section title="Default" description="Type a message and press Ctrl+Enter or click the send button.">
        <ComponentDemo centered={false} noPad className="p-4">
          <PromptInput onSubmit={handleSubmit} />
          {submitted.length > 0 && (
            <div className="mt-4 space-y-2">
              <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary font-medium">Submitted messages:</div>
              {submitted.map((msg, i) => (
                <div key={i} className="flex gap-2 items-start text-sm text-notion-text dark:text-dark-text">
                  <Badge variant="default" size="sm">{i + 1}</Badge>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          )}
        </ComponentDemo>
        <CodeBlock language="tsx">{`<PromptInput
  placeholder="Ask anything… (Ctrl+Enter to send)"
  onSubmit={(value) => sendMessage(value)}
/>`}</CodeBlock>
      </Section>

      <Section title="With Model Selector" description="Attach a model picker above the textarea.">
        <ComponentDemo centered={false} noPad className="p-4">
          <PromptInput
            model={model}
            onModelChange={setModel}
            placeholder="Choose your model, then ask anything…"
          />
        </ComponentDemo>
        <CodeBlock language="tsx">{`<PromptInput
  model={selectedModel}
  onModelChange={setModel}
  onSubmit={handleSubmit}
/>`}</CodeBlock>
      </Section>

      <Section title="Disabled State" description="Shown while the AI is generating a response.">
        <ComponentDemo centered={false} noPad className="p-4">
          <PromptInput
            disabled
            placeholder="AI is responding… please wait"
          />
        </ComponentDemo>
      </Section>
    </div>
  )
}
