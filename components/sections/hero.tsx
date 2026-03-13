'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CTAButton } from '@/components/ui/cta-button'
import { CheckCircle, Users, Trophy, Clock } from 'lucide-react'

const trustIndicators = [
  { icon: Users, value: '300+', label: 'Clients Coached' },
  { icon: Trophy, value: '8+', label: 'Years Experience' },
  { icon: Clock, value: '24/7', label: 'Support Access' },
]

const highlights = [
  'Personalized training plans',
  'Weekly check-ins & adjustments',
  'Nutrition guidance included',
  'Access to private community',
]

interface HeroProps {
  onCTAClick: () => void
}

export function Hero({ onCTAClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
              Online Fitness Coaching
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]">
              Build the body you{' '}
              <span className="text-gradient">deserve</span>
            </h1>
            
            <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Structured training programs designed for real results. 
              Whether you want to lose fat, build muscle, or both, 
              I&apos;ll guide you every step of the way.
            </p>

            {/* Highlights */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle className="size-5 text-primary flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <CTAButton onClick={onCTAClick} size="xl" showArrow>
                Start Your Program
              </CTAButton>
              <CTAButton 
                variant="outline" 
                size="xl"
                onClick={() => document.getElementById('transformations')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Results
              </CTAButton>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-trainer.jpg"
                alt="Daniel Cross - Personal Trainer"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 lg:-left-12 glass-card p-4 lg:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="size-12 lg:size-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <Trophy className="size-6 lg:size-7 text-primary" />
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold">98%</p>
                  <p className="text-xs lg:text-sm text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 lg:mt-24 grid grid-cols-3 gap-4 lg:gap-8"
        >
          {trustIndicators.map((item, index) => (
            <div 
              key={item.label}
              className="glass-card p-4 lg:p-6 text-center"
            >
              <item.icon className="size-6 lg:size-8 text-primary mx-auto mb-2 lg:mb-3" />
              <p className="text-xl lg:text-3xl font-bold">{item.value}</p>
              <p className="text-xs lg:text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
