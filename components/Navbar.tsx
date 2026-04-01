'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 80)
  })

  const isActive = (href: string) => pathname === href

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-md bg-white/90 border-b border-light-border shadow-lg'
            : 'bg-transparent'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Logo className="text-xl" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center flex-1 justify-center">
            {links.map(({ href, label }) => (
              <motion.div key={href} whileHover={{ y: -2 }}>
                <Link
                  href={href}
                  className="relative text-light-text-secondary hover:text-light-text transition-colors duration-200 group text-sm font-medium"
                >
                  {label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-300 ${
                      isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <motion.div className="hidden md:block">
            <motion.a
              href="/contact"
              className="bg-primary text-white font-semibold rounded-lg px-6 py-2.5 inline-block glow-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(0, 102, 255, 0.2)' }}
              whileTap={{ scale: 0.97 }}
            >
              Get a Quote
            </motion.a>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-light-bg z-40 mt-16 pt-8"
          >
            <div className="flex flex-col gap-6 px-4">
              {links.map(({ href, label }, index) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <Link
                    href={href}
                    className={`text-lg font-display ${
                      isActive(href) ? 'text-primary' : 'text-light-text-secondary'
                    } hover:text-primary transition-colors duration-200`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 4 * 0.07 }}
                className="mt-6"
              >
                <a
                  href="/contact"
                  className="block bg-primary text-white font-semibold rounded-lg px-5 py-3 text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get a Quote
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
