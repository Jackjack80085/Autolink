'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useInView } from 'framer-motion'

interface StatCounterProps {
  value: number
  suffix?: string
  label: string
}

export default function StatCounter({ value, suffix = '', label }: StatCounterProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const motionValue = useMotionValue(0)
  const displayValue = useTransform(motionValue, (latest) => Math.floor(latest).toString())

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration: 2.5,
        ease: 'easeOut',
      })
    }
  }, [isInView, motionValue, value])

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-baseline justify-center gap-1 mb-3">
        <motion.span className="font-display font-bold text-4xl md:text-5xl text-blue-accent">
          {displayValue}
        </motion.span>
        {suffix && <span className="text-2xl text-blue-accent font-bold">{suffix}</span>}
      </div>
      <p className="text-light-text-secondary text-sm md:text-base font-medium">{label}</p>
    </motion.div>
  )
}
