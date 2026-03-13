'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { MotionWrapper } from '@/components/animations/motion-wrapper'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How does online coaching work?',
    answer: 'After signing up, you will receive a detailed questionnaire about your goals, lifestyle, and training history. Based on this, I create your personalized training and nutrition plan. We communicate through our coaching app where you log workouts, track nutrition, and receive feedback. Weekly check-ins ensure your program is always optimized for progress.',
  },
  {
    question: 'Do I need a gym membership?',
    answer: 'While most programs are designed for gym training with access to barbells, dumbbells, and machines, I can create home-based programs if needed. Just let me know your equipment availability, and I will adapt the program accordingly.',
  },
  {
    question: 'How often will we communicate?',
    answer: 'You have unlimited messaging access throughout your coaching. I typically respond within 24 hours. Additionally, we have structured weekly check-ins where we review your progress, adjust your program, and address any questions or challenges.',
  },
  {
    question: 'What if I have dietary restrictions?',
    answer: 'Absolutely accommodated! Whether you are vegetarian, vegan, have allergies, or religious dietary requirements, I will create a nutrition plan that fits your needs while still helping you reach your goals.',
  },
  {
    question: 'How quickly will I see results?',
    answer: 'Most clients notice improvements in energy, strength, and mood within the first 2-3 weeks. Visible body composition changes typically become noticeable around weeks 4-6. Remember, sustainable transformation takes time - we are building habits for life, not quick fixes.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer: 'Yes, you can cancel anytime with 30 days notice. There are no long-term contracts. I believe in earning your commitment through results, not locking you into agreements.',
  },
  {
    question: 'What app do you use for coaching?',
    answer: 'I use a professional coaching platform that allows you to view your workouts with video demonstrations, log your training, track nutrition, upload progress photos, and message me directly - all in one place.',
  },
  {
    question: 'Do you offer competition prep?',
    answer: 'Yes! I have experience preparing clients for bodybuilding and physique competitions. Competition prep requires a higher level of commitment and is available through the Strength & Power program or custom arrangements.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="FAQ"
          title="Questions & answers"
          subtitle="Everything you need to know about working with me."
        />

        <MotionWrapper variant="fadeUp">
          <div className="glass-card p-6 lg:p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
