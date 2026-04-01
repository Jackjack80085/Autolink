'use client'

import { motion } from 'framer-motion'
import { ChevronDown, CheckCircle2 } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceCard from '@/components/ServiceCard'
import StatCounter from '@/components/StatCounter'
import { services } from '@/lib/services'
import * as LucideIcons from 'lucide-react'

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-light-bg pt-20">
        <div className="absolute inset-0 texture-grid opacity-50" />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="text-primary text-xs tracking-[0.3em] uppercase font-body font-semibold">
              [ ELV & IT INFRASTRUCTURE ]
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-800 leading-[1.05] mb-6 text-light-text"
          >
            Smart Infrastructure.{' '}
            <span className="text-gradient">Bangalore Ready.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-light-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Comprehensive ELV and IT infrastructure solutions for Bangalore's tech ecosystem. From
            data centers to corporate campuses, we deliver excellence.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/services"
              className="bg-primary text-white font-semibold rounded-lg px-8 py-3 text-center glow-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(31, 91, 124, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Services
            </motion.a>
            <motion.a
              href="/contact"
              className="border-2 border-primary text-primary font-semibold rounded-lg px-8 py-3 text-center hover:bg-primary-light transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Request a Quote
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Animated chevron */}
        <motion.div
          className="absolute bottom-8 z-10"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-primary" size={32} />
        </motion.div>
      </section>

      {/* SECTION 2: TICKER STRIP */}
      <section className="bg-light-card border-y border-light-border py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-8">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-8">
              {[
                'CCTV Surveillance',
                'Structured Cabling',
                'Fire Alarm Systems',
                'Access Control',
                'PA & AV Systems',
                'Data Networking',
                'Wi-Fi Solutions',
                'Building Management',
              ].map((item, idx) => (
                <span key={idx} className="text-light-text-secondary text-sm tracking-widest uppercase font-semibold flex items-center gap-2">
                  {item}
                  {idx < 7 && <span className="text-primary">◈</span>}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: STATS */}
      <section className="bg-light-card border-y border-light-border py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-r border-light-border last:border-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <StatCounter value={30} suffix="+" label="Years Experience" />
              </motion.div>
            </div>
            <div className="border-r border-light-border last:border-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <StatCounter value={500} suffix="+" label="Projects Delivered" />
              </motion.div>
            </div>
            <div className="border-r border-light-border last:border-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <StatCounter value={24} suffix="/7" label="Technical Support" />
              </motion.div>
            </div>
            <div className="border-r border-light-border last:border-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <StatCounter value={50} suffix="+" label="Technology Partners" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES PREVIEW */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase font-body font-semibold">
              [ WHAT WE DO ]
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-light-text mb-4"
          >
            Core Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-light-text-secondary text-lg max-w-2xl mx-auto"
          >
            Comprehensive ELV and IT solutions designed to transform your infrastructure
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, index) => {
            const Icon = (LucideIcons as any)[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <ServiceCard
                  icon={Icon}
                  title={service.title}
                  description={service.description}
                  accent={service.accent}
                />
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* SECTION 5: ABOUT SNIPPET */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="text-primary text-xs tracking-[0.3em] uppercase font-body font-semibold">
              [ ABOUT US ]
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-light-text mt-4 mb-6">
              About Autolink Infotech
            </h2>
            <p className="text-light-text-secondary mb-4 leading-relaxed">
              Founded with a mission to deliver complete ELV and IT infrastructure solutions, Autolink
              Infotech has been serving the Saudi Arabian market with certified expertise and long-term
              partnerships. We believe in integrity, technical excellence, and putting our customers first.
            </p>
            <p className="text-light-text-secondary mb-8 leading-relaxed">
              Our team of certified engineers and project managers brings decades of combined experience
              in designing, implementing, and supporting mission-critical infrastructure across diverse
              industries.
            </p>
            <motion.a
              href="/about"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-semibold group"
              whileHover={{ x: 5 }}
            >
              Learn More About Us
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </motion.a>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="space-y-4">
              {[
                'ISO-Compliant Installations',
                'Certified Engineers',
                'Nationwide Project Delivery',
                '24/7 AMC Support',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-light-bg-secondary border border-light-border hover:border-primary/30 transition-all duration-300"
                  whileHover={{ x: 5, boxShadow: '0 5px 20px rgba(0, 102, 255, 0.1)' }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CheckCircle2 size={24} className="text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-light-text font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-light-text mb-12"
        >
          Industries We Serve
        </motion.h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            'Corporate Offices',
            'Healthcare & Hospitals',
            'Hotels & Hospitality',
            'Airports & Transport',
            'Residential Complexes',
            'Industrial Facilities',
            'Smart Cities',
            'Educational Institutions',
          ].map((industry, index) => (
            <motion.div
              key={index}
              className="bg-light-card border border-light-border rounded-full px-6 py-3 text-light-text-secondary text-sm font-medium hover:border-primary hover:text-primary hover:bg-primary-light transition-all duration-300 cursor-default"
              whileHover={{ scale: 1.1, y: -3 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              {industry}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 7: CTA BANNER */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-light via-light-card to-teal-light border border-light-border p-12 md:p-16 text-center glow-primary"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, type: 'spring' }}
          viewport={{ once: true }}
          whileHover={{ boxShadow: '0 30px 60px rgba(0, 102, 255, 0.2)' }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-display font-bold text-light-text mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to Transform Your Infrastructure?
          </motion.h2>
          <motion.p
            className="text-light-text-secondary text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Get in touch with our team to discuss your project requirements and receive a customized
            solution.
          </motion.p>
          <motion.a
            href="/contact"
            className="inline-block bg-primary text-white font-semibold rounded-lg px-8 py-3 hover:opacity-90 transition-opacity glow-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us Today
          </motion.a>
        </motion.div>
      </section>
    </div>
  )
}
