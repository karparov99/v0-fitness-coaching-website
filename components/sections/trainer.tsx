'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MotionWrapper } from '@/components/animations/motion-wrapper'
import { CTAButton } from '@/components/ui/cta-button'
import { Award, Users, GraduationCap, MapPin } from 'lucide-react'

const credentials = [
  { icon: GraduationCap, label: 'Certified Personal Trainer (NASM)' },
  { icon: Award, label: 'Sports Nutrition Specialist' },
  { icon: Users, label: '300+ Online Clients Coached' },
  { icon: MapPin, label: 'Based in Sofia, Bulgaria' },
]

interface TrainerProps {
  onCTAClick: () => void
}

export function Trainer({ onCTAClick }: TrainerProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <MotionWrapper variant="slideInLeft">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/images/trainer-portrait.jpg"
                  alt="Daniel Cross - Personal Trainer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              
              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-6 lg:-right-8 glass-card p-4 lg:p-6">
                <p className="text-3xl lg:text-4xl font-bold text-primary">8+</p>
                <p className="text-sm text-muted-foreground">Years of<br />Experience</p>
              </div>
            </div>
          </MotionWrapper>

          {/* Content */}
          <MotionWrapper variant="slideInRight">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
              About Daniel
            </span>
            
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight">
              Your coach, your partner in{' '}
              <span className="text-gradient">transformation</span>
            </h2>
            
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I&apos;m Daniel Cross, and I&apos;ve spent the last 8 years helping people 
                transform their bodies and lives through structured training and 
                evidence-based nutrition.
              </p>
              <p>
                My approach is simple: no fads, no shortcuts, just proven methods 
                that deliver sustainable results. Whether you&apos;re looking to lose 
                fat, build muscle, or completely transform your physique, I&apos;ll 
                create a program tailored specifically to your goals and lifestyle.
              </p>
              <p>
                Having coached over 300 clients online, I understand that everyone&apos;s 
                journey is different. That&apos;s why every program I create is fully 
                personalized, with weekly adjustments based on your progress.
              </p>
            </div>

            {/* Credentials */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="size-5 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item.label}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <CTAButton onClick={onCTAClick} size="lg" showArrow>
                Work With Me
              </CTAButton>
              <Link href="/contact">
                <CTAButton variant="outline" size="lg">
                  Contact Daniel
                </CTAButton>
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
