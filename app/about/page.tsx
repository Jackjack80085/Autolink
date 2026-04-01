'use client'

import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Star,
  Users,
  Lightbulb,
  Target,
  User,
} from 'lucide-react'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'

export default function AboutPage() {
  const coreValues = [
    { icon: ShieldCheck, title: 'Integrity', description: 'Honest, transparent partnerships' },
    { icon: Star, title: 'Excellence', description: 'Technical expertise and quality' },
    { icon: Users, title: 'Customer First', description: 'Your success is our priority' },
    { icon: Lightbulb, title: 'Innovation', description: 'Cutting-edge solutions' },
  ]

  const partners = [
    'Cisco',
    'Dell',
    'HP',
    'Hikvision',
    'Dahua',
    'Bosch',
    'Honeywell',
    'Avaya',
    'Yealink',
    'D-Link',
    'TP-Link',
    'APC by Schneider',
  ]

  const team = [
    { role: 'Managing Director', name: 'Leadership' },
    { role: 'Head of Engineering', name: 'Technical Expertise' },
    { role: 'Senior Project Manager', name: 'Project Excellence' },
  ]

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-light-bg-secondary border-b border-light-border py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4 text-light-text-secondary text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <span>About</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">About Us</h1>
            <p className="text-light-text-secondary text-lg max-w-2xl">
              Delivering exceptional ELV and IT infrastructure solutions across Saudi Arabia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
              Our Story
            </h2>
            <p className="text-light-text-secondary mb-4 leading-relaxed">
              Autolink Infotech was founded with a clear mission: to provide complete, integrated ELV
              and IT infrastructure solutions to businesses across Saudi Arabia. What started as a
              dedicated team of engineers has grown into a trusted partner for hundreds of organizations.
            </p>
            <p className="text-light-text-secondary mb-4 leading-relaxed">
              We built our reputation on three pillars: technical expertise, customer commitment, and
              continuous innovation. Whether it's a corporate office, hospital, hotel, or industrial
              facility, we bring the same level of professionalism and attention to detail.
            </p>
            <p className="text-light-text-secondary leading-relaxed">
              Today, with three decades of combined experience and partnerships with leading global
              technology providers, we continue to push the boundaries of what's possible in ELV and IT
              infrastructure.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="space-y-8">
              <div className="border-l-4 border-primary/30 pl-6">
                <h3 className="font-display font-bold text-light-text mb-1">Company Founded</h3>
                <p className="text-light-text-secondary text-sm">Building the foundation</p>
              </div>
              <div className="border-l-4 border-primary/30 pl-6">
                <h3 className="font-display font-bold text-light-text mb-1">100+ Projects</h3>
                <p className="text-light-text-secondary text-sm">Regional expansion begins</p>
              </div>
              <div className="border-l-4 border-primary/30 pl-6">
                <h3 className="font-display font-bold text-light-text mb-1">Regional Growth</h3>
                <p className="text-light-text-secondary text-sm">Expanding across KSA</p>
              </div>
              <div className="border-l-4 border-primary/30 pl-6">
                <h3 className="font-display font-bold text-light-text mb-1">500+ Projects & Growing</h3>
                <p className="text-light-text-secondary text-sm">Market leader status</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="bg-light-card border-l-4 border-primary rounded-2xl p-8 border-b border-r border-light-border"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="flex items-start gap-4 mb-4">
              <ShieldCheck size={32} className="text-primary flex-shrink-0" />
              <h3 className="text-2xl font-display font-bold text-light-text">Our Mission</h3>
            </div>
            <p className="text-light-text-secondary leading-relaxed">
              To deliver comprehensive, innovative ELV and IT infrastructure solutions that empower
              businesses to operate safely, efficiently, and securely.
            </p>
          </motion.div>

          <motion.div
            className="bg-light-card border-l-4 border-teal-accent rounded-2xl p-8 border-b border-r border-light-border"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="flex items-start gap-4 mb-4">
              <Target size={32} className="text-secondary flex-shrink-0" />
              <h3 className="text-2xl font-display font-bold text-light-text">Our Vision</h3>
            </div>
            <p className="text-light-text-secondary leading-relaxed">
              To be the trusted partner of choice for intelligent, secure, and sustainable infrastructure
              solutions across the Middle East.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-12 text-center">
          Core Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                className="bg-light-card/60 border border-light-border rounded-2xl p-6 text-center group hover:border-primary/40 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-80px' }}
              >
                <Icon size={40} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-display font-bold text-light-text mb-2">{value.title}</h3>
                <p className="text-light-text-secondary text-sm">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Technology Partners */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-12 text-center">
          Technology Partners
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="bg-light-card border border-light-border rounded-xl px-6 py-4 text-center text-light-text-secondary font-medium text-sm hover:border-primary hover:text-text-primary transition-all duration-200 cursor-default"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true, margin: '-80px' }}
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Placeholders */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-12 text-center">
          Leadership Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="bg-light-card border border-light-border rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <div className="w-16 h-16 rounded-full bg-navy-700 flex items-center justify-center text-primary mx-auto mb-4">
                <User size={32} />
              </div>
              <h3 className="font-display font-bold text-light-text mb-2">{member.role}</h3>
              <p className="text-light-text-secondary text-sm">{member.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-light-card to-accent/10 border border-light-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-light-text-secondary mb-8 text-lg">
            Let's discuss how we can help elevate your infrastructure.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-light-text font-semibold rounded-lg px-8 py-3 hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
