'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CTAButton } from './cta-button'
import { GlassCard } from './glass-card'
import { Flame, Dumbbell, Zap, Heart, ArrowRight } from 'lucide-react'

const programs = [
  { id: 'fat-loss', icon: Flame, title: 'Fat Loss', price: 149 },
  { id: 'muscle', icon: Dumbbell, title: 'Muscle Building', price: 149 },
  { id: 'strength', icon: Zap, title: 'Strength & Power', price: 179 },
  { id: 'lifestyle', icon: Heart, title: 'Lifestyle Coaching', price: 129 },
]

interface StartTrainingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function StartTrainingModal({ open, onOpenChange }: StartTrainingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Choose Your Program
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Select a program to get started. Each includes a free consultation.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-3">
          {programs.map((program) => (
            <GlassCard 
              key={program.id}
              className="p-4 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <program.icon className="size-6 text-primary" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-foreground">{program.title}</h3>
                  <p className="text-sm text-muted-foreground">${program.price}/month</p>
                </div>
                <ArrowRight className="size-5 text-muted-foreground" />
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Not sure which program is right for you?
          </p>
          <CTAButton variant="outline" className="w-full">
            Book a Free Consultation
          </CTAButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
