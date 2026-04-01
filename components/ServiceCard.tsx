'use client'

import { LucideIcon, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href?: string
  accent?: 'blue' | 'teal'
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  accent = 'blue',
}: ServiceCardProps) {
  const accentColor = accent === 'blue' ? 'text-primary' : 'text-secondary'
  const bgColor = accent === 'blue' ? 'bg-primary-light' : 'bg-secondary-light'
  const shadowColor = accent === 'blue' ? 'rgba(31, 91, 124, 0.15)' : 'rgba(0, 191, 165, 0.15)'

  return (
    <motion.div
      whileHover={{
        y: -12,
        boxShadow: `0 30px 60px ${shadowColor}`,
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
      className="bg-light-card border border-light-border hover:border-primary/60 rounded-2xl p-6 transition-all duration-300 group relative overflow-hidden cursor-pointer"
    >
      {/* Animated background gradient on hover */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Icon container with animation */}
      <motion.div
        className={`relative w-14 h-14 rounded-xl ${bgColor} flex items-center justify-center ${accentColor} mb-4 group-hover:rotate-6`}
        whileHover={{ scale: 1.15 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        <motion.div
          animate={{ rotate: 0 }}
          whileHover={{ rotate: 12 }}
        >
          <Icon size={28} />
        </motion.div>
      </motion.div>

      {/* Title with animation */}
      <motion.h3
        className="font-display font-bold text-lg text-light-text mb-2 relative"
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
      >
        {title}
      </motion.h3>

      {/* Description with fade */}
      <motion.p
        className="text-light-text-secondary text-sm leading-relaxed mb-4 relative"
        initial={{ opacity: 0.9 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {description}
      </motion.p>

      {/* Arrow icon with animation */}
      <motion.div
        className={`absolute bottom-6 right-6 ${accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        animate={{ x: 0, y: 0 }}
        whileHover={{ x: 4, y: -4 }}
      >
        <motion.div
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.2 }}
        >
          <ArrowUpRight size={22} />
        </motion.div>
      </motion.div>

      {/* Shine effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.8) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
        whileHover={{
          backgroundPosition: ['200% 200%', '-200% -200%'],
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  )
}
