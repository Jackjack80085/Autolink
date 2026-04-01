'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle2 } from 'lucide-react'

interface FormData {
  fullName: string
  companyName: string
  email: string
  phone: string
  service: string
  projectLocation: string
  projectDescription: string
  source: string
}

export default function InquiryForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
    reset()

    // Reset success state after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000)
  }

  const inputClass =
    'w-full bg-navy-800 border border-navy-700 rounded-lg px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/20 outline-none transition-all duration-200'

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <CheckCircle2 size={64} className="text-teal-accent mx-auto mb-4" />
        <h2 className="text-3xl font-display font-bold text-white mb-2">Message Sent!</h2>
        <p className="text-text-secondary">We'll be in touch within 24 hours.</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Full Name <span className="text-blue-accent">*</span>
        </label>
        <input
          type="text"
          placeholder="Your full name"
          className={inputClass}
          {...register('fullName', { required: 'Full name is required' })}
        />
        {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">Company Name</label>
        <input
          type="text"
          placeholder="Your company name"
          className={inputClass}
          {...register('companyName')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Email Address <span className="text-blue-accent">*</span>
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          className={inputClass}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">Phone Number</label>
        <input
          type="tel"
          placeholder="+966 50 123 4567"
          className={inputClass}
          {...register('phone')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Service of Interest <span className="text-blue-accent">*</span>
        </label>
        <select
          className={inputClass}
          {...register('service', { required: 'Please select a service' })}
        >
          <option value="">-- Select a service --</option>
          <option value="surveillance">CCTV & Surveillance</option>
          <option value="cabling">Structured Cabling</option>
          <option value="fire-alarm">Fire Alarm Systems</option>
          <option value="access-control">Access Control</option>
          <option value="av-systems">PA & AV Systems</option>
          <option value="networking">Data Networking</option>
          <option value="telephony">IP Telephony</option>
          <option value="bms">Building Management</option>
          <option value="amc">AMC Contract</option>
          <option value="general">General Inquiry</option>
        </select>
        {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">Project Location</label>
        <input
          type="text"
          placeholder="Project location"
          className={inputClass}
          {...register('projectLocation')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">Project Description</label>
        <textarea
          rows={5}
          placeholder="Tell us about your project..."
          className={inputClass}
          {...register('projectDescription')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">How did you hear about us?</label>
        <select className={inputClass} {...register('source')}>
          <option value="">-- Select an option --</option>
          <option value="google">Google Search</option>
          <option value="referral">Referral</option>
          <option value="linkedin">LinkedIn</option>
          <option value="exhibition">Exhibition</option>
          <option value="other">Other</option>
        </select>
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-accent text-navy-950 font-bold rounded-lg py-4 text-base flex items-center justify-center gap-2 disabled:opacity-70"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Sending...
          </>
        ) : (
          'Send Inquiry'
        )}
      </motion.button>
    </form>
  )
}
