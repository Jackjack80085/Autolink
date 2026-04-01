'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-light-bg-secondary border-t border-light-border mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Logo & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Logo className="text-xl mb-4" />
            <p className="text-primary font-semibold text-sm mb-3 italic">
              Connecting Intelligence. Securing Infrastructure.
            </p>
            <p className="text-light-text-secondary text-sm leading-relaxed">
              ELV and IT infrastructure solutions for Bangalore's thriving tech ecosystem.
            </p>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display font-bold text-light-text mb-6">Quick Links</h3>
            <ul className="space-y-3 text-light-text-secondary text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <motion.li key={href} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={href}
                    className="relative inline-block hover:text-light-text transition-colors duration-200 group"
                  >
                    {label}
                    <span className="absolute bottom-0 left-0 h-[1px] bg-primary w-0 group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display font-bold text-light-text mb-6">Contact</h3>
            <div className="space-y-3 mb-6 text-light-text-secondary text-sm">
              <motion.div className="flex items-start gap-3" whileHover={{ x: 5 }}>
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span>Bangalore, Karnataka, India</span>
              </motion.div>
              <motion.div className="flex items-start gap-3" whileHover={{ x: 5 }}>
                <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+918030274949"
                  className="hover:text-light-text transition-colors"
                >
                  +91 80 302 74949
                </a>
              </motion.div>
              <motion.div className="flex items-start gap-3" whileHover={{ x: 5 }}>
                <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@autolinkinfotech.com"
                  className="hover:text-light-text transition-colors"
                >
                  info@autolinkinfotech.com
                </a>
              </motion.div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <motion.a
                href="mailto:info@autolinkinfotech.com"
                className="text-light-text-secondary hover:text-primary transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail size={20} />
              </motion.a>
              <motion.a
                href="tel:+966138979498"
                className="text-light-text-secondary hover:text-primary transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Decorative Line */}
        <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent mb-6" />

        {/* Bottom Bar */}
        <div className="border-t border-light-border pt-6 flex flex-col md:flex-row justify-between items-center text-light-text-secondary text-sm">
          <span>&copy; 2026 Autolink Infotech. All rights reserved.</span>
          <span>Autolink Infotech</span>
        </div>
      </div>
    </footer>
  )
}
