'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { StaggerContainer, StaggerItem } from '@/components/animations/motion-wrapper'
import { MessageSquare, ClipboardList, Play, TrendingUp } from 'lucide-react'

const steps = [
  {
    id: 1,
    icon: MessageSquare,
    title: 'Free Consultation',
    description: 'We start with a call to understand your goals, lifestyle, and what has or has not worked for you before.',
  },
  {
    id: 2,
    icon: ClipboardList,
    title: 'Custom Plan',
    description: 'I create your personalized training and nutrition plan based on your goals, schedule, and preferences.',
  },
  {
    id: 3,
    icon: Play,
    title: 'Execute & Track',
    description: 'Follow your program while logging progress. I review everything and provide feedback via our app.',
  },
  {
    id: 4,
    icon: TrendingUp,
    title: 'Adapt & Grow',
    description: 'Weekly check-ins to adjust your program, celebrate wins, and overcome any obstacles together.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Process"
          title="How it works"
          subtitle="A simple, proven process that gets results without the guesswork."
        />

        <StaggerContainer 
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <StaggerItem key={step.id}>
              <div className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-px bg-border" />
                )}
                
                <div className="text-center">
                  <div className="relative inline-flex">
                    <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <step.icon className="size-7 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.id}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
