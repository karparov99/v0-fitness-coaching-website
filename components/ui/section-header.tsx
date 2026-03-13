'use client'

import { MotionWrapper } from '@/components/animations/motion-wrapper'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  badge?: string
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeader({ 
  badge, 
  title, 
  subtitle, 
  centered = true,
  className 
}: SectionHeaderProps) {
  return (
    <MotionWrapper 
      variant="fadeUp"
      className={cn(
        'mb-12 lg:mb-16',
        centered && 'text-center',
        className
      )}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
          {badge}
        </span>
      )}
      <h2 className={cn(
        'text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight',
        centered && 'text-balance'
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          'mt-4 text-lg text-muted-foreground max-w-2xl',
          centered && 'mx-auto'
        )}>
          {subtitle}
        </p>
      )}
    </MotionWrapper>
  )
}
