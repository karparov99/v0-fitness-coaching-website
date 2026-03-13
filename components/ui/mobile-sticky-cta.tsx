'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CTAButton } from './cta-button'

interface MobileStickyCTAProps {
  onClick: () => void
}

export function MobileStickyCTA({ onClick }: MobileStickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 glass border-t border-border lg:hidden"
        >
          <CTAButton 
            onClick={onClick} 
            size="lg" 
            className="w-full"
            showArrow
          >
            Start Your Program
          </CTAButton>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
