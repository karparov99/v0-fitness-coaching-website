'use client'

import { MotionWrapper } from '@/components/animations/motion-wrapper'
import { CTAButton } from '@/components/ui/cta-button'

interface CTASectionProps {
  onCTAClick: () => void
}

export function CTASection({ onCTAClick }: CTASectionProps) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper variant="fadeUp">
          <div className="glass-card p-8 lg:p-16 text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
              Limited Spots Available
            </span>
            
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight">
              Your transformation starts{' '}
              <span className="text-gradient">today</span>
            </h2>
            
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stop putting it off. Every day you wait is another day away from the 
              body and confidence you deserve. Let&apos;s build something incredible together.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAButton onClick={onCTAClick} size="xl" showArrow>
                Get Your Program
              </CTAButton>
              <p className="text-sm text-muted-foreground">
                Free consultation included
              </p>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                <span>300+ clients coached</span>
                <span className="hidden sm:inline">&bull;</span>
                <span>98% satisfaction rate</span>
                <span className="hidden sm:inline">&bull;</span>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
