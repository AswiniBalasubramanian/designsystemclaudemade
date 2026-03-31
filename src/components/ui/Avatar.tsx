import { cn } from '@/lib/utils'

export interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  shape?: 'circle' | 'square'
  className?: string
}

const sizeClasses: Record<string, string> = {
  xs: 'w-5 h-5 text-xs',
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
}

const bgColors = [
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-purple-100 text-purple-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-yellow-100 text-yellow-700',
  'bg-teal-100 text-teal-700',
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function hashName(name: string) {
  return name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
}

export function Avatar({ src, alt, name, size = 'md', shape = 'circle', className }: AvatarProps) {
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-md'
  const colorClass = name ? bgColors[hashName(name) % bgColors.length] : 'bg-notion-bg-hover text-notion-text-secondary'

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? name ?? 'Avatar'}
        className={cn('object-cover flex-shrink-0', sizeClasses[size], shapeClass, className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center font-semibold flex-shrink-0',
        sizeClasses[size],
        shapeClass,
        colorClass,
        className
      )}
      aria-label={name ?? 'Avatar'}
    >
      {name ? getInitials(name) : '?'}
    </div>
  )
}
