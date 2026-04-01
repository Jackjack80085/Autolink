'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Link from 'next/link'
import InquiryForm from '@/components/InquiryForm'

export default function ContactPage() {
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
              <span>Contact</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">Contact Us</h1>
            <p className="text-light-text-secondary text-lg max-w-2xl">
              Get in touch with our team to discuss your infrastructure needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-4">
              Let's Talk About Your Project
            </h2>
            <p className="text-light-text-secondary mb-8 text-lg">
              Our team is ready to help you find the perfect solution for your infrastructure needs.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <MapPin size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-light-text mb-1">Location</h3>
                  <p className="text-light-text-secondary">Al-Khobar, Saudi Arabia</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-light-text mb-1">Phone</h3>
                  <a href="tel:+966138979498" className="text-light-text-secondary hover:text-primary transition-colors">
                    +966 13 8979498
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-light-text mb-1">Email</h3>
                  <a href="mailto:info@autolinkinfotech.com" className="text-light-text-secondary hover:text-primary transition-colors">
                    info@autolinkinfotech.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-light-text mb-1">Business Hours</h3>
                  <p className="text-light-text-secondary">Sun–Thu: 8AM–6PM (KSA Time)</p>
                </div>
              </div>
            </div>

            {/* Decorative Line */}
            <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-accent my-8" />

            {/* Response Time Badge */}
            <motion.div
              className="bg-secondary/10 border border-secondary/20 rounded-full px-4 py-3 inline-flex items-center gap-2 text-secondary text-sm"
              whileHover={{ scale: 1.05 }}
            >
              <Clock size={16} />
              <span>We respond within 24 hours</span>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-light-card/40 border border-light-border rounded-2xl p-8 backdrop-blur-sm">
              <InquiryForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-light-text mb-12 text-center">
          Frequently Asked Questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              q: 'What types of projects do you handle?',
              a: 'We handle all types of ELV and IT infrastructure projects, from small office installations to large-scale enterprise deployments across healthcare, hospitality, industrial, and residential sectors.',
            },
            {
              q: 'How long does a typical project take?',
              a: 'Project duration varies based on scope and complexity. Simple installations may take days, while large-scale deployments can span months. We provide detailed timelines during the planning phase.',
            },
            {
              q: 'Do you offer 24/7 support?',
              a: 'Yes, we offer 24/7 technical support through our Annual Maintenance Contracts (AMC). Our emergency hotline is available round-the-clock for critical issues.',
            },
            {
              q: 'Are your installations certified?',
              a: 'All our installations are ISO-compliant and certified. We provide full testing reports and documentation to ensure compliance with international standards.',
            },
            {
              q: 'Can you work with our existing systems?',
              a: 'Absolutely. We specialize in integrating new systems with existing infrastructure, ensuring seamless compatibility and minimal disruption to operations.',
            },
            {
              q: 'What is your warranty policy?',
              a: 'We offer comprehensive warranties on all installations, typically ranging from 1-5 years depending on the service. Extended warranties and AMC options are available.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-light-card/60 border border-light-border rounded-2xl p-6 hover:border-blue-accent/40 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <h3 className="font-display font-bold text-light-text mb-3">{item.q}</h3>
              <p className="text-light-text-secondary text-sm leading-relaxed">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional CTA */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-light-card to-accent/10 border border-light-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-light-text mb-4">
            Have More Questions?
          </h2>
          <p className="text-light-text-secondary mb-8 text-lg">
            Contact us at{' '}
            <a href="tel:+966138979498" className="text-primary hover:text-secondary font-semibold">
              +966 13 8979498
            </a>{' '}
            or email us at{' '}
            <a href="mailto:info@autolinkinfotech.com" className="text-primary hover:text-secondary font-semibold">
              info@autolinkinfotech.com
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
