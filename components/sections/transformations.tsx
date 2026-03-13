'use client'

import Image from 'next/image'
import { SectionHeader } from '@/components/ui/section-header'
import { GlassCard } from '@/components/ui/glass-card'
import { CTAButton } from '@/components/ui/cta-button'
import { MotionWrapper, StaggerContainer, StaggerItem } from '@/components/animations/motion-wrapper'
import { ArrowRight } from 'lucide-react'

const transformations = [
  {
    id: 1,
    name: 'Marcus D.',
    duration: '6 months',
    program: 'Fat Loss',
    stats: '-28kg',
    beforeImage: '/images/transformation-1-before.jpg',
    afterImage: '/images/transformation-1-after.jpg',
  },
  {
    id: 2,
    name: 'Elena S.',
    duration: '4 months',
    program: 'Muscle Building',
    stats: '+5kg muscle',
    beforeImage: '/images/transformation-2-before.jpg',
    afterImage: '/images/transformation-2-after.jpg',
  },
  {
    id: 3,
    name: 'David K.',
    duration: '8 months',
    program: 'Body Recomp',
    stats: '-15kg fat, +8kg muscle',
    beforeImage: '/images/transformation-3-before.jpg',
    afterImage: '/images/transformation-3-after.jpg',
  },
]

interface TransformationsProps {
  onCTAClick: () => void
}

export function Transformations({ onCTAClick }: TransformationsProps) {
  return (
    <section id="transformations" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Results"
          title="Transformations that speak"
          subtitle="Real clients, real results. No filters, no tricks - just hard work and proper coaching."
        />

        <StaggerContainer 
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {transformations.map((transformation) => (
            <StaggerItem key={transformation.id}>
              <GlassCard className="overflow-hidden p-0" hover={false}>
                {/* Before/After Images */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 grid grid-cols-2">
                    <div className="relative">
                      <Image
                        src={transformation.beforeImage}
                        alt={`${transformation.name} before`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-1 text-xs font-medium bg-background/80 rounded">
                        Before
                      </span>
                    </div>
                    <div className="relative">
                      <Image
                        src={transformation.afterImage}
                        alt={`${transformation.name} after`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded">
                        After
                      </span>
                    </div>
                  </div>
                  
                  {/* Arrow overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <ArrowRight className="size-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {transformation.name}
                    </h3>
                    <span className="text-sm text-primary font-medium">
                      {transformation.stats}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {transformation.program} &bull; {transformation.duration}
                  </p>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA Banner */}
        <MotionWrapper variant="fadeUp" delay={0.4} className="mt-16">
          <div className="glass-card p-8 lg:p-12 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Ready to be the next success story?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join 300+ clients who have transformed their bodies with structured coaching and proven methods.
            </p>
            <CTAButton onClick={onCTAClick} size="xl" showArrow>
              Start Your Transformation
            </CTAButton>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
