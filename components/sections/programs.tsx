'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { GlassCard } from '@/components/ui/glass-card'
import { CTAButton } from '@/components/ui/cta-button'
import { StaggerContainer, StaggerItem } from '@/components/animations/motion-wrapper'
import { Flame, Dumbbell, Zap, Heart, Check } from 'lucide-react'

const programs = [
  {
    id: 'fat-loss',
    icon: Flame,
    title: 'Fat Loss',
    subtitle: 'Sustainable weight loss',
    description: 'Strategic calorie deficit combined with strength training to preserve muscle while burning fat.',
    features: [
      'Custom macro targets',
      'Progressive training splits',
      'Cardio optimization',
      'Weekly adjustments',
    ],
    price: 149,
    popular: true,
  },
  {
    id: 'muscle-building',
    icon: Dumbbell,
    title: 'Muscle Building',
    subtitle: 'Lean mass gains',
    description: 'Hypertrophy-focused programming with proper nutrition timing for maximum muscle growth.',
    features: [
      'Volume periodization',
      'Protein optimization',
      'Recovery protocols',
      'Form video reviews',
    ],
    price: 149,
    popular: false,
  },
  {
    id: 'strength',
    icon: Zap,
    title: 'Strength & Power',
    subtitle: 'Peak performance',
    description: 'Powerlifting and strength-focused training for those who want to lift heavy and perform.',
    features: [
      'Compound lift focus',
      'Peaking protocols',
      'Accessory programming',
      'Competition prep optional',
    ],
    price: 179,
    popular: false,
  },
  {
    id: 'lifestyle',
    icon: Heart,
    title: 'Lifestyle Coaching',
    subtitle: 'Holistic wellness',
    description: 'Balanced approach combining fitness, nutrition, and habit building for long-term health.',
    features: [
      'Flexible training',
      'Intuitive eating guidance',
      'Stress management',
      'Sleep optimization',
    ],
    price: 129,
    popular: false,
  },
]

interface ProgramsProps {
  onCTAClick: () => void
}

export function Programs({ onCTAClick }: ProgramsProps) {
  return (
    <section id="programs" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Programs"
          title="Choose your path"
          subtitle="Every program includes personalized coaching, weekly check-ins, and unlimited messaging support."
        />

        <StaggerContainer 
          staggerDelay={0.1}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((program) => (
            <StaggerItem key={program.id}>
              <GlassCard className={`h-full flex flex-col relative ${program.popular ? 'ring-2 ring-primary' : ''}`}>
                {program.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <program.icon className="size-6 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground">
                  {program.title}
                </h3>
                <p className="text-sm text-primary mt-1">
                  {program.subtitle}
                </p>
                
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-grow">
                  {program.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="size-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold text-foreground">${program.price}</span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                  
                  <CTAButton 
                    onClick={onCTAClick}
                    variant={program.popular ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    Get Started
                  </CTAButton>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
