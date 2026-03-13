'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { SocialProof } from '@/components/sections/social-proof'
import { Programs } from '@/components/sections/programs'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Transformations } from '@/components/sections/transformations'
import { Trainer } from '@/components/sections/trainer'
import { FAQ } from '@/components/sections/faq'
import { CTASection } from '@/components/sections/cta-section'
import { StartTrainingModal } from '@/components/ui/start-training-modal'
import { BackToTop } from '@/components/ui/back-to-top'
import { MobileStickyCTA } from '@/components/ui/mobile-sticky-cta'

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false)

  const openModal = () => setModalOpen(true)

  return (
    <>
      <Navbar onCTAClick={openModal} />
      
      <main>
        <Hero onCTAClick={openModal} />
        <SocialProof />
        <Programs onCTAClick={openModal} />
        <HowItWorks />
        <Transformations onCTAClick={openModal} />
        <Trainer onCTAClick={openModal} />
        <FAQ />
        <CTASection onCTAClick={openModal} />
      </main>

      <Footer />
      
      <BackToTop />
      <MobileStickyCTA onClick={openModal} />
      <StartTrainingModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
