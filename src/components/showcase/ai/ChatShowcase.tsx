import { useState, useCallback } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { CodeBlock } from '@/components/showcase/CodeBlock'
import { ChatThread } from '@/components/ui/ai/ChatThread'
import { PromptInput } from '@/components/ui/ai/PromptInput'
import { StreamingText } from '@/components/ui/ai/StreamingText'
import type { ChatMessageData } from '@/components/ui/ai/types'
import { useToast } from '@/components/ui/Toast'

const SEED_MESSAGES: ChatMessageData[] = [
  {
    id: '1', role: 'user', content: 'What makes a great B2B design system?',
    timestamp: '10:32 AM',
  },
  {
    id: '2', role: 'assistant',
    content: 'A great B2B design system prioritizes consistency, developer ergonomics, and accessibility. The key pillars are: (1) a well-defined token system for colors, spacing, and typography, (2) composable components that work across contexts, and (3) clear documentation with real usage examples. Unlike consumer products, B2B systems need to handle dense data, complex forms, and frequent power users.',
    timestamp: '10:32 AM',
  },
  {
    id: '3', role: 'user', content: 'How should I handle dark mode?',
    timestamp: '10:33 AM',
  },
  {
    id: '4', role: 'assistant',
    content: 'For dark mode, use CSS custom properties (variables) as an abstraction layer. Instead of hardcoding colors in components, reference semantic tokens like `--color-surface` or `--color-text-primary`. Then map these tokens to different values in light and dark contexts. Tailwind\'s `dark:` variant with the `class` strategy is ideal — it lets users toggle manually without flash of unstyled content.',
    timestamp: '10:33 AM',
  },
]

const AI_REPLIES = [
  'That\'s a great question! Based on the design system architecture we\'ve built, the Notion-inspired token system gives you semantic naming (like `notion-text` and `notion-border`) that maps cleanly to both light and dark values.',
  'I recommend starting with the foundations — colors, typography, and spacing — before building components. A solid token system prevents the need to rewrite components later when branding changes.',
  'Accessibility is often overlooked in B2B products, but it\'s critical. Make sure every interactive component has proper focus states, ARIA labels, and sufficient color contrast. The WCAG AA standard requires 4.5:1 contrast for normal text.',
  'Component composition is key: build small, single-purpose primitives (Button, Badge, Avatar) first, then compose them into complex patterns (Table with sorting, Card with stats). This keeps each piece testable and reusable.',
]

let replyIndex = 0

export default function ChatShowcase() {
  const [messages, setMessages] = useState<ChatMessageData[]>(SEED_MESSAGES)
  const [isThinking, setIsThinking] = useState(false)
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const { toast } = useToast()

  const handleSubmit = useCallback((value: string) => {
    const userId = Date.now().toString()
    const assistantId = (Date.now() + 1).toString()
    const reply = AI_REPLIES[replyIndex % AI_REPLIES.length]
    replyIndex++

    // Add user message
    setMessages(prev => [...prev, {
      id: userId,
      role: 'user',
      content: value,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }])

    // Show thinking
    setIsThinking(true)

    setTimeout(() => {
      setIsThinking(false)

      // Add streaming assistant message
      setMessages(prev => [...prev, {
        id: assistantId,
        role: 'assistant',
        content: <StreamingText
          text={reply}
          speed={20}
          onDone={() => {
            setStreamingId(null)
            setMessages(msgs => msgs.map(m =>
              m.id === assistantId
                ? { ...m, content: reply, isStreaming: false }
                : m
            ))
          }}
        />,
        isStreaming: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }])
      setStreamingId(assistantId)
    }, 800)
  }, [])

  const handleCopy = useCallback((_id: string) => {
    toast({ variant: 'success', title: 'Copied!', description: 'Message copied to clipboard.' })
  }, [toast])

  return (
    <div className="space-y-12">
      <PageHeader
        title="Chat Interface"
        description="A full interactive AI chat interface with streaming responses, thinking states, and feedback controls."
      />

      <Section title="Live Chat Demo" description="Type a message and press Ctrl+Enter or click Send. The AI will stream a response.">
        <ComponentDemo centered={false} noPad>
          <div className="flex flex-col h-[520px]">
            <ChatThread
              messages={messages}
              isThinking={isThinking}
              onCopy={handleCopy}
              className="flex-1 overflow-y-auto"
            />
            <div className="border-t border-notion-border dark:border-dark-border p-3">
              <PromptInput
                onSubmit={handleSubmit}
                disabled={isThinking || !!streamingId}
                placeholder={isThinking || streamingId ? 'AI is responding…' : 'Ask a question about design systems…'}
              />
            </div>
          </div>
        </ComponentDemo>
        <CodeBlock language="tsx">{`<ChatThread
  messages={messages}
  isThinking={isThinking}
  onCopy={(id) => copyToClipboard(id)}
/>
<PromptInput
  onSubmit={handleSend}
  disabled={isThinking}
/>`}</CodeBlock>
      </Section>
    </div>
  )
}
