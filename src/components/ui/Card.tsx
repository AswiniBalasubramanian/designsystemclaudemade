import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

// Base Card
export interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg' | 'none'
  hover?: boolean
}

const paddingMap = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({ children, className, padding = 'md', hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md shadow-sm',
        paddingMap[padding],
        hover && 'hover:shadow-md hover:border-notion-border-dark dark:hover:border-dark-border-dark transition-all duration-150 cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}

// Stat Card
export interface StatCardProps {
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down' | 'flat'
  icon?: React.ReactNode
  className?: string
}

export function StatCard({ label, value, change, trend, icon, className }: StatCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-notion-text-secondary'

  return (
    <Card className={className}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-notion-text dark:text-dark-text">{value}</p>
        </div>
        {icon && (
          <div className="p-2 bg-notion-bg-secondary dark:bg-dark-bg rounded-md text-notion-text-secondary dark:text-dark-text-secondary">
            {icon}
          </div>
        )}
      </div>
      {change && (
        <div className={cn('flex items-center gap-1 mt-3 text-xs font-medium', trendColor)}>
          <TrendIcon size={13} />
          <span>{change}</span>
        </div>
      )}
    </Card>
  )
}

// Feature Card
export interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
  className?: string
}

export function FeatureCard({ icon, title, description, href, className }: FeatureCardProps) {
  const Wrapper = href ? 'a' : 'div'

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className={cn(
        'block bg-white dark:bg-dark-bg-secondary border border-notion-border dark:border-dark-border rounded-md p-6',
        'hover:shadow-md hover:border-notion-border-dark dark:hover:border-dark-border-dark transition-all duration-150',
        href && 'cursor-pointer',
        className
      )}
    >
      <div className="p-2 bg-notion-bg-secondary dark:bg-dark-bg rounded-md w-fit text-notion-text-secondary dark:text-dark-text-secondary mb-4">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-notion-text dark:text-dark-text mb-1.5">{title}</h3>
      <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary leading-relaxed">{description}</p>
    </Wrapper>
  )
}
