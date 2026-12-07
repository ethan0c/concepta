'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Phone24Regular, Mail24Regular, Location24Regular, Clock24Regular, CheckmarkCircle24Regular, ArrowRight24Regular } from "@fluentui/react-icons";
import { PageShell } from '@/components/layout'
import { site } from '@/lib/site'
import { InternalHeroSection } from "@/components/sections";

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojkeolo'

const fieldClass =
  'w-full px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border-input)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent'
const labelClass = 'block text-sm text-[var(--color-text)] mb-2'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')

    const form = e.currentTarget
    const data = new FormData(form)

    // A filled honeypot means a bot: pretend it worked and send nothing.
    if (data.get('_gotcha')) {
      setStatus('success')
      form.reset()
      return
    }

    const firstName = ((data.get('name') as string) || '').split(' ')[0]
    const company = (data.get('company') as string) || ''
    const subject = (data.get('subject') as string) || ''
    let emailSubject = firstName
    if (company) emailSubject += ` from ${company}`
    if (subject) emailSubject += ` (${subject})`

    const payload: Record<string, string> = {}
    data.forEach((value, key) => {
      payload[key] = value as string
    })
    payload._subject = emailSubject

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <PageShell>
        <InternalHeroSection
          label="Contact Us"
          title="Contact Concepta Innovation Services"
          tagline="Let's talk about secure, governed, and modern IT solutions."
          description="Whether you're exploring AI-enabled automation, cybersecurity and Zero Trust, application and platform support, or broader IT modernization initiatives, our team is ready to help."
        />

        {/* Contact Information & Form */}
        <section className="py-16 sm:py-20 lg:py-24 bg-[var(--color-surface)]">
          <div className="page-container">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl concepta-section-heading mb-6">Contact Information</h2>
                  <p className="text-lg text-[var(--color-text-muted)] mb-8">
                    Reach out to discuss how Concepta can support your mission and technology goals.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone24Regular className="concepta-page-icon flex-shrink-0" />
                    <div>
                      <h3 className="text-lg concepta-heading-h3 mb-1">Phone</h3>
                      <a href={site.phoneHref} className="concepta-inline-link">{site.phone}</a>
                      <p className="text-sm text-[var(--color-text-subtle)]">Monday-Friday, 8:00 AM - 6:00 PM EST</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail24Regular className="concepta-page-icon flex-shrink-0" />
                    <div>
                      <h3 className="text-lg concepta-heading-h3 mb-1">Email</h3>
                      <a href={`mailto:${site.email}`} className="concepta-inline-link break-all">{site.email}</a>
                      <p className="text-sm text-[var(--color-text-subtle)]">We respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Location24Regular className="concepta-page-icon flex-shrink-0" />
                    <div>
                      <h3 className="text-lg concepta-heading-h3 mb-1">Headquarters</h3>
                      <p className="text-[var(--color-text-muted)]">
                        1451 Rockville Pike, Suite 250<br />
                        Rockville, MD 20852
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock24Regular className="concepta-page-icon flex-shrink-0" />
                    <div>
                      <h3 className="text-lg concepta-heading-h3 mb-1">Business Hours</h3>
                      <p className="text-[var(--color-text-muted)]">
                        Monday-Friday: 8:00 AM - 6:00 PM EST<br />
                        Weekend: Emergency support available
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className="concepta-card bg-[var(--color-surface)]"
              >
                <h2 className="text-2xl concepta-section-heading mb-6">Send Us a Message</h2>

                {status === 'success' && (
                  <div role="status" className="flex items-center gap-3 p-4 bg-[var(--color-success-bg)] border border-[var(--color-success-border)] text-[var(--color-success-text)] text-sm mb-6">
                    <CheckmarkCircle24Regular className="concepta-page-icon-sm flex-shrink-0" />
                    <span>Thank you! Your message has been sent. We&apos;ll be in touch soon.</span>
                  </div>
                )}

                {status === 'error' && (
                  <div role="alert" className="p-4 bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-sm mb-6">
                    Something went wrong. Please try again or email us directly at {site.email}.
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot: hidden from people, filled in by bots. Formspree drops submissions where _gotcha is set. */}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        className={fieldClass}
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                        className={fieldClass}
                        placeholder="your.email@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className={labelClass}>
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        className={fieldClass}
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        className={fieldClass}
                        placeholder="(123) 456-7890"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>
                      Area of Interest *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className={fieldClass}
                    >
                      <option value="">Select an area of interest</option>
                      <option value="AI & Intelligent Automation">AI &amp; Intelligent Automation</option>
                      <option value="Cybersecurity & Zero Trust">Cybersecurity &amp; Zero Trust</option>
                      <option value="Application & Platform Support">Application &amp; Platform Support</option>
                      <option value="IT Operations & Service Desk">IT Operations &amp; Service Desk</option>
                      <option value="Cloud & Solution Architecture">Cloud &amp; Solution Architecture</option>
                      <option value="General IT Consulting / Advisory">General IT Consulting / Advisory</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      className={`${fieldClass} resize-y`}
                      placeholder="Tell us about your IT, AI, cybersecurity, or modernization needs..."
                    />
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      value="agreed"
                      required
                      className="mt-1 w-4 h-4 text-[var(--color-primary)] border-[var(--color-border-input)] focus:ring-[var(--color-primary)]"
                    />
                    <label htmlFor="consent" className="text-sm text-[var(--color-text-muted)]">
                      I agree to receive communications from Concepta Innovation Services and understand that I can unsubscribe at any time. *
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn btn-primary w-full py-3 px-6"
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    <ArrowRight24Regular className="w-4 h-4 shrink-0" />
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-[var(--color-border)] text-center">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Prefer to schedule a call?{' '}
                    <a href={site.phoneHref} className="concepta-inline-link transition-colors">
                      Call us directly at {site.phone}
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

    </PageShell>
  )
}
