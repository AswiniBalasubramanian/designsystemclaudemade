export interface ChatMessageData {
  id: string
  role: 'user' | 'assistant'
  content: string | React.ReactNode
  timestamp?: string
  userName?: string
  avatar?: string
  isStreaming?: boolean
}

export interface ModelOption {
  id: string
  name: string
  provider: 'openai' | 'anthropic' | 'google'
  contextWindow: string
  speed: 'fast' | 'balanced' | 'powerful'
}
