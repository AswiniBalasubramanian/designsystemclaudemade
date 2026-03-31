import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ColorSwatchProps {
  name: string
  value: string
  tailwindClass?: string
  small?: boolean
}

function getContrastRatio(hex: string): 'white' | 'black' {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? 'black' : 'white'
}

export function ColorSwatch({ name, value, tailwindClass, small = false }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false)
  const textColor = getContrastRatio(value)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        'group flex flex-col rounded-md overflow-hidden border border-black/10 text-left transition-transform hover:scale-[1.02] cursor-pointer',
        small ? 'w-full' : 'w-full'
      )}
    >
      <div
        className={cn('flex items-end p-2 font-mono text-xs font-medium', small ? 'h-12' : 'h-20')}
        style={{ backgroundColor: value, color: textColor }}
      >
        {copied ? '✓ Copied!' : value}
      </div>
      <div className="p-2 bg-white dark:bg-dark-bg-secondary border-t border-black/10">
        <div className="text-xs font-medium text-notion-text dark:text-dark-text truncate">{name}</div>
        {tailwindClass && (
          <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary font-mono truncate">{tailwindClass}</div>
        )}
      </div>
    </button>
  )
}
