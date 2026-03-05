"use client";

import { motion } from "framer-motion";
import { contactInfo } from "@/data/contact";

function ContactInfoItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-11 h-11 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0 text-navy-700 border border-navy-100">
        {icon}
      </div>
      <div>
        <p className="font-body font-semibold text-navy-900 text-sm mb-1">{label}</p>
        <div className="font-body text-navy-700/70 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export default function ContactContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-gradient pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 40H1440V10C1100 35 700 0 400 20C200 35 100 5 0 20V40Z" fill="#FAF8F4"/>
          </svg>
        </div>
        <div className="container-max relative text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
            <span className="section-label text-gold-400">Get in Touch</span>
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
          </div>
          <h1 className="font-display text-white leading-tight mb-4" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
            We&apos;re Here to Help
          </h1>
          <p className="font-body text-white/65 text-lg max-w-lg mx-auto">
            Visit us, call us, or send a message. Our administration team is happy to answer your questions.
          </p>
        </div>
      </section>

      {/* Full-Width Map */}
      <section aria-label="School location map" className="w-full">
        <div className="w-full h-[450px] md:h-[520px] relative bg-navy-100">
          <iframe
            title="Kamachi Shanmugam Matriculation School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.0!2d79.7748!3d11.7480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a548c0b0b0b0b0b%3A0x0!2sCuddalore+OT%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale-[20%] contrast-[1.05]"
          />
          {/* Map overlay label */}
          <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-5 py-3 shadow-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-gradient flex items-center justify-center text-gold-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
            </div>
            <div>
              <p className="font-display font-semibold text-navy-900 text-sm">KSMS School</p>
              <p className="font-body text-navy-700/60 text-xs">Cuddalore OT, Tamil Nadu</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Information — 2/5 */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-6 h-0.5 bg-gold-gradient rounded-full" />
                  <span className="section-label">Contact Details</span>
                </div>
                <h2 className="font-display text-navy-900 text-3xl font-semibold mb-6">
                  Reach Out to Us
                </h2>
              </div>

              <div className="space-y-5">
                <ContactInfoItem
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                      <circle cx="12" cy="9" r="2.5"/>
                    </svg>
                  }
                  label="Address"
                >
                  <p>{contactInfo.address}</p>
                </ContactInfoItem>

                <ContactInfoItem
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 8.18a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L11.09 13a16 16 0 0 0 5.91 5.91l1.21-1.21a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  }
                  label="Phone Numbers"
                >
                  {contactInfo.phones.map((phone) => (
                    <p key={phone}>{phone}</p>
                  ))}
                </ContactInfoItem>

                <ContactInfoItem
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  }
                  label="Email"
                >
                  <p>{contactInfo.email}</p>
                </ContactInfoItem>

                <ContactInfoItem
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  }
                  label="Office Timings"
                >
                  <p>{contactInfo.officeTimings.weekdays}</p>
                  <p>{contactInfo.officeTimings.saturday}</p>
                  <p>{contactInfo.officeTimings.sunday}</p>
                </ContactInfoItem>
              </div>
            </motion.div>

            {/* Contact Form — 3/5 */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-card">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-6 h-0.5 bg-gold-gradient rounded-full" />
                  <span className="section-label">Send a Message</span>
                </div>
                <h2 className="font-display text-navy-900 text-3xl font-semibold mb-8">
                  Have a Question?
                </h2>

                {/* Form (UI only — no backend) */}
                <form className="space-y-5" aria-label="Contact form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-body font-semibold text-navy-900 text-sm mb-2">
                        Full Name <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-cream font-body text-navy-900 text-sm placeholder:text-navy-400 focus:outline-none focus:border-navy-600 focus:ring-2 focus:ring-navy-200 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-body font-semibold text-navy-900 text-sm mb-2">
                        Phone Number <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-cream font-body text-navy-900 text-sm placeholder:text-navy-400 focus:outline-none focus:border-navy-600 focus:ring-2 focus:ring-navy-200 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-body font-semibold text-navy-900 text-sm mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-cream font-body text-navy-900 text-sm placeholder:text-navy-400 focus:outline-none focus:border-navy-600 focus:ring-2 focus:ring-navy-200 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block font-body font-semibold text-navy-900 text-sm mb-2">
                      Subject <span className="text-gold-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-cream font-body text-navy-900 text-sm focus:outline-none focus:border-navy-600 focus:ring-2 focus:ring-navy-200 transition-all"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="admissions">Admissions Enquiry</option>
                      <option value="first-grade">First Grade Institution</option>
                      <option value="fees">Fee Structure</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-body font-semibold text-navy-900 text-sm mb-2">
                      Message <span className="text-gold-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Write your message or question here..."
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-cream font-body text-navy-900 text-sm placeholder:text-navy-400 focus:outline-none focus:border-navy-600 focus:ring-2 focus:ring-navy-200 transition-all resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Send Message
                  </button>

                  <p className="font-body text-navy-700/50 text-xs text-center">
                    * Backend integration required for form submission. Currently UI only.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
