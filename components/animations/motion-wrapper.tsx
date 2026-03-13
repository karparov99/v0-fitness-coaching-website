'use client'

import { motion, type HTMLMotionProps, type Variants } from 'framer-motion'
import { forwardRef } from 'react'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' } 
  }
}

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5, ease: 'easeOut' } 
  }
}

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 0.5, ease: 'easeOut' } 
  }
}

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.6, ease: 'easeOut' } 
  }
}

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.6, ease: 'easeOut' } 
  }
}

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const variantMap = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideInLeft,
  slideInRight,
  staggerContainer
}

type VariantName = keyof typeof variantMap

interface MotionWrapperProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  variant?: VariantName
  delay?: number
  className?: string
  children: React.ReactNode
}

export const MotionWrapper = forwardRef<HTMLDivElement, MotionWrapperProps>(
  ({ variant = 'fadeUp', delay = 0, className, children, ...props }, ref) => {
    const selectedVariant = variantMap[variant]
    
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          ...selectedVariant,
          visible: {
            ...selectedVariant.visible,
            transition: {
              ...(typeof selectedVariant.visible === 'object' && 'transition' in selectedVariant.visible 
                ? selectedVariant.visible.transition 
                : {}),
              delay
            }
          }
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

MotionWrapper.displayName = 'MotionWrapper'

interface StaggerContainerProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  staggerDelay?: number
  className?: string
  children: React.ReactNode
}

export const StaggerContainer = forwardRef<HTMLDivElement, StaggerContainerProps>(
  ({ staggerDelay = 0.1, className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: staggerDelay
            }
          }
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

StaggerContainer.displayName = 'StaggerContainer'

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  className?: string
  children: React.ReactNode
}

export const StaggerItem = forwardRef<HTMLDivElement, StaggerItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        variants={fadeUp}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

StaggerItem.displayName = 'StaggerItem'
