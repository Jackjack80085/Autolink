'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'down'
  className?: string
  duration?: number
  type?: 'slide' | 'fade' | 'pop' | 'scale'
}

export default function AnimatedSection({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  duration = 0.6,
  type = 'slide',
}: AnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const directionOffset = {
    up: { y: 40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    down: { y: -40, x: 0 },
  }

  const offset = directionOffset[direction]

  const getInitial = () => {
    switch (type) {
      case 'fade':
        return { opacity: 0 }
      case 'pop':
        return { opacity: 0, scale: 0.8 }
      case 'scale':
        return { opacity: 0, scale: 0.9 }
      default:
        return { opacity: 0, ...offset }
    }
  }

  const getAnimate = () => {
    switch (type) {
      case 'fade':
        return { opacity: 1 }
      case 'pop':
        return { opacity: 1, scale: 1 }
      case 'scale':
        return { opacity: 1, scale: 1 }
      default:
        return { opacity: 1, x: 0, y: 0 }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={getInitial()}
      animate={isInView ? getAnimate() : getInitial()}
      transition={{
        duration,
        delay,
        ease: type === 'pop' ? [0.34, 1.56, 0.64, 1] : [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
