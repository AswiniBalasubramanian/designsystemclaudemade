import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { CodeBlock } from '@/components/showcase/CodeBlock'
import { Button } from '@/components/ui/Button'
import { StreamingText } from '@/components/ui/ai/StreamingText'

const SAMPLE_LONG = `AI-powered design systems bridge the gap between human creativity and machine intelligence. They provide consistent patterns for building interfaces that communicate uncertainty, stream information progressively, and respond to user intent in real time.`

const SAMPLES = {
  fast:   { speed: 10,  text: 'Fast streaming at 10ms per character — ideal for code completion.' },
  normal: { speed: 30,  text: 'Normal streaming at 30ms per character — the standard for conversational AI responses.' },
  slow:   { speed: 80,  text: 'Slow streaming at 80ms per character — good for dramatic effect or emphasis.' },
}

export default function StreamingShowcase() {
  const [running, setRunning] = useState(false)
  const [key, setKey] = useState(0)
  const [speed, setSpeed] = useState(30)

  const handleStart = () => { setKey(k => k + 1); setRunning(true) }
  const handleReset = () => { setKey(k => k + 1); setRunning(false) }

  return (
    <div className="space-y-12">
      <PageHeader
        title="Streaming Text"
        description="The StreamingText component renders text progressively, character by character — essential for AI chat interfaces."
      />

      <Section title="Live Demo" description="Adjust speed and watch the text stream in.">
        <ComponentDemo centered={false} className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Button variant="primary" size="sm" onClick={handleStart}>Start</Button>
            <Button variant="secondary" size="sm" onClick={handleReset}>Reset</Button>
            <div className="flex items-center gap-2 ml-2">
              <span className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">Speed</span>
              <input
                type="range" min={5} max={100} step={5} value={speed}
                onChange={e => setSpeed(Number(e.target.value))}
                className="w-24 accent-primary-500"
              />
              <span className="text-xs font-mono text-notion-text-secondary dark:text-dark-text-secondary w-12">{speed}ms/ch</span>
            </div>
          </div>
          <div className="min-h-[60px] text-sm text-notion-text dark:text-dark-text leading-relaxed">
            <StreamingText key={key} text={running ? SAMPLE_LONG : ''} speed={speed} onDone={() => setRunning(false)} />
          </div>
        </ComponentDemo>
        <CodeBlock language="tsx">{`<StreamingText
  text="Your AI response text here..."
  speed={30}
  cursor={true}
  onDone={() => console.log('done')}
/>`}</CodeBlock>
      </Section>

      <Section title="Speed Variants" description="Three preset speeds side by side.">
        <ComponentDemo centered={false} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {(Object.entries(SAMPLES) as [string, typeof SAMPLES.fast][]).map(([label, cfg]) => (
              <div key={label} className="space-y-2">
                <div className="text-xs font-semibold text-notion-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">{label}</div>
                <div className="text-sm text-notion-text dark:text-dark-text leading-relaxed min-h-[80px]">
                  <StreamingText key={`${label}-${key}`} text={cfg.text} speed={cfg.speed} />
                </div>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="In Context">
        <ComponentDemo centered={false} className="p-6 space-y-4">
          <h2 className="text-2xl font-semibold text-notion-text dark:text-dark-text">
            <StreamingText key={`h-${key}`} text="The future of design systems" speed={40} />
          </h2>
          <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary leading-relaxed">
            <StreamingText key={`p-${key}`} text="Combining structured tokens with adaptive AI patterns creates interfaces that feel alive and responsive." speed={20} />
          </p>
          <pre className="text-xs font-mono bg-notion-bg-secondary dark:bg-dark-bg-secondary p-3 rounded text-primary-600 dark:text-primary-400">
            <StreamingText key={`c-${key}`} text={`const response = await ai.complete({ prompt, stream: true })`} speed={15} />
          </pre>
        </ComponentDemo>
      </Section>
    </div>
  )
}
