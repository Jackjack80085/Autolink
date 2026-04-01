'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import { services } from '@/lib/services'
import * as LucideIcons from 'lucide-react'

export default function ServicesPage() {
  const serviceStats = {
    surveillance: ['4K Resolution Support', 'Real-time Monitoring', 'Cloud & Local Storage'],
    cabling: ['Certified Cat6a Installations', 'Up to 10Gbps Data Transfer', 'Full Test Reports Provided'],
    'fire-alarm': ['International Compliance', 'Addressable System Technology', 'Annual Certification'],
    'access-control': ['Multi-factor Authentication', 'Cloud-based Management', '99.9% Uptime SLA'],
    'av-systems': ['4K Video Support', 'Wireless Microphone Systems', 'Outdoor Projection'],
    networking: ['Redundant Architecture', 'WiFi 6 Deployment', 'Security Management'],
    telephony: ['Unified Communications', 'Mobile Integration', 'Call Recording & Analytics'],
    bms: ['Energy Monitoring', 'Automated Scheduling', 'Remote Diagnostics'],
  }

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-light-card border-b border-light-border py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4 text-light-text-secondary text-sm">
              <a href="/" className="hover:text-primary transition-colors">
                Home
              </a>
              <span>/</span>
              <span>Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-light-text mb-4">
              Our Services
            </h1>
            <p className="text-light-text-secondary text-lg max-w-2xl">
              Comprehensive ELV and IT infrastructure solutions tailored to your business needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Sections */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {services.map((service, index) => {
          const Icon = (LucideIcons as any)[service.icon]
          const isLeftLayout = index % 2 === 0
          const stats = (serviceStats as any)[service.id] || []
          const accentColor = service.accent === 'blue' ? 'text-primary' : 'text-secondary'
          const bgColor = service.accent === 'blue' ? 'bg-blue-light' : 'bg-teal-light'

          return (
            <section key={service.id} className="py-20 border-b border-light-border">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Content */}
                <AnimatedSection
                  direction={isLeftLayout ? 'left' : 'up'}
                  className={isLeftLayout ? '' : 'order-2'}
                >
                  <div className={`w-14 h-14 rounded-xl ${bgColor} border border-light-border flex items-center justify-center mb-6`}>
                    <Icon size={28} className={accentColor} />
                  </div>

                  <h2 className="text-4xl md:text-5xl font-display font-bold text-light-text mb-4">
                    {service.title}
                  </h2>

                  <p className="text-light-text-secondary text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.subItems.map((item, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle2 size={20} className={`${accentColor} flex-shrink-0 mt-1`} />
                        <span className="text-light-text">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.a
                    href="/contact"
                    className={`inline-block px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      service.accent === 'blue'
                        ? 'bg-primary text-white hover:shadow-lg hover:shadow-blue-accent/30'
                        : 'bg-secondary text-white hover:shadow-lg hover:shadow-teal-accent/30'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Request a Quote
                  </motion.a>
                </AnimatedSection>

                {/* Right Column - Stats Card */}
                <AnimatedSection
                  direction={isLeftLayout ? 'right' : 'up'}
                  className={isLeftLayout ? '' : 'order-1'}
                >
                  <motion.div
                    className={`bg-light-card rounded-2xl p-8 border-t-2 border-x border-b border-light-border ${
                      service.accent === 'blue' ? 'border-t-blue-accent' : 'border-t-teal-accent'
                    }`}
                    whileHover={{
                      boxShadow: `0 20px 40px ${service.accent === 'blue' ? 'rgba(0, 102, 255, 0.1)' : 'rgba(0, 166, 126, 0.1)'}`,
                      y: -5,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-display font-bold text-light-text mb-6">
                      Key Capabilities
                    </h3>
                    <div className="space-y-4">
                      {stats.map((stat: string, i: number) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.4 }}
                          viewport={{ once: true }}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mt-2 ${
                              service.accent === 'blue' ? 'bg-primary' : 'bg-secondary'
                            }`}
                          />
                          <p className="text-light-text-secondary">{stat}</p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-light-border">
                      <p className="text-light-text-secondary text-sm mb-4">
                        Ready to get started with {service.title.toLowerCase()}?
                      </p>
                      <motion.a
                        href={`/contact?service=${service.id}`}
                        className={`inline-flex items-center gap-2 font-semibold text-sm group ${accentColor}`}
                        whileHover={{ x: 5 }}
                      >
                        Schedule a consultation
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                      </motion.a>
                    </div>
                  </motion.div>
                </AnimatedSection>
              </div>
            </section>
          )
        })}
      </div>

      {/* AMC Section */}
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-blue-light via-light-card to-teal-light border border-light-border rounded-3xl p-10 md:p-16 glow-primary"
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, type: 'spring' }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-display font-bold text-light-text mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Annual Maintenance Contracts (AMC)
            </motion.h2>
            <motion.p
              className="text-light-text-secondary text-lg mb-8 max-w-3xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Keep your infrastructure running smoothly with our comprehensive maintenance contracts. We
              provide preventive maintenance, 24/7 emergency support, and guaranteed SLAs for peace of mind.
            </motion.p>

            <div className="flex flex-wrap gap-4 mb-8">
              {[
                'Preventive Maintenance',
                '24/7 Emergency Support',
                'SLA Guarantees',
                'Software Renewals',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-light-card border border-light-border rounded-lg px-4 py-2 text-light-text text-sm flex items-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  {feature}
                </motion.div>
              ))}
            </div>

            <motion.a
              href="/contact?service=amc"
              className="inline-block bg-secondary text-white font-semibold rounded-lg px-8 py-3 hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More About AMC
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
