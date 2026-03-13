'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { GlassCard } from '@/components/ui/glass-card'
import { StaggerContainer, StaggerItem } from '@/components/animations/motion-wrapper'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Alex M.',
    role: 'Lost 25kg in 6 months',
    content: 'Daniel completely transformed not just my body, but my mindset. The structured approach and constant support made all the difference. Best investment I ever made.',
    rating: 5,
    avatar: 'A',
  },
  {
    id: 2,
    name: 'Sarah K.',
    role: 'Gained lean muscle',
    content: 'After years of random workouts, finally seeing real progress. Daniel explains everything so clearly and adjusts the program based on my feedback. Highly recommend!',
    rating: 5,
    avatar: 'S',
  },
  {
    id: 3,
    name: 'Michael R.',
    role: 'Competition prep',
    content: 'Prepared me for my first physique competition. His attention to detail and knowledge of nutrition timing was incredible. Placed 2nd in my category!',
    rating: 5,
    avatar: 'M',
  },
  {
    id: 4,
    name: 'Emma L.',
    role: 'Postpartum transformation',
    content: 'As a new mom, I needed something flexible. Daniel created a program that fit my schedule and helped me regain confidence in my body. Forever grateful.',
    rating: 5,
    avatar: 'E',
  },
  {
    id: 5,
    name: 'James T.',
    role: 'Strength gains',
    content: 'Doubled my lifting numbers in 8 months. The progressive overload approach and form corrections via video were game-changers. Worth every penny.',
    rating: 5,
    avatar: 'J',
  },
  {
    id: 6,
    name: 'Lisa P.',
    role: 'Lifestyle change',
    content: 'Not just a trainer, but a mentor. Daniel taught me how to maintain my results long-term. Two years later and I am still going strong.',
    rating: 5,
    avatar: 'L',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating 
              ? 'fill-primary text-primary' 
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  )
}

export function SocialProof() {
  return (
    <section className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="Real people, real results"
          subtitle="Hear from clients who transformed their bodies and lives with structured coaching."
        />

        <StaggerContainer 
          staggerDelay={0.1}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <GlassCard className="h-full flex flex-col">
                <Quote className="size-8 text-primary/30 mb-4" />
                
                <p className="text-foreground leading-relaxed flex-grow">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <StarRating rating={testimonial.rating} />
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
