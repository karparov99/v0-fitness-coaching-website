'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { GlassCard } from '@/components/ui/glass-card'
import { CTAButton } from '@/components/ui/cta-button'
import { StartTrainingModal } from '@/components/ui/start-training-modal'
import { BackToTop } from '@/components/ui/back-to-top'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, MapPin, Clock, Instagram, Youtube, ArrowLeft } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'daniel@crossfitbydaniel.com',
    href: 'mailto:daniel@crossfitbydaniel.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Sofia, Bulgaria',
    href: null,
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
]

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
]

export default function ContactPage() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Navbar onCTAClick={() => setModalOpen(true)} />
      
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
                Get in Touch
              </span>
              
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight mb-4">
                Contact <span className="text-gradient">Daniel</span>
              </h1>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                Have questions about coaching? Want to discuss your goals? 
                Send me a message and I&apos;ll get back to you within 24 hours.
              </p>

              <GlassCard hover={false}>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input 
                        id="firstName" 
                        placeholder="John"
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        placeholder="Doe"
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      placeholder="john@example.com"
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input 
                      id="subject" 
                      placeholder="Question about coaching"
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your goals..."
                      rows={5}
                      className="bg-background/50 resize-none"
                    />
                  </div>
                  
                  <CTAButton type="submit" size="lg" className="w-full">
                    Send Message
                  </CTAButton>
                </form>
              </GlassCard>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:pt-20"
            >
              <GlassCard className="mb-6">
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Contact Information
                </h2>
                
                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="size-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a 
                            href={item.href}
                            className="text-foreground hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard>
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Follow Me
                </h2>
                
                <div className="flex items-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="size-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="size-5" />
                    </a>
                  ))}
                </div>
                
                <p className="mt-4 text-sm text-muted-foreground">
                  Follow for daily fitness tips, workout ideas, and client transformations.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
      <StartTrainingModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
