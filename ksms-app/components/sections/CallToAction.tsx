"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-navy-gradient rounded-4xl overflow-hidden px-8 md:px-16 py-16 md:py-20 text-center"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
            <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full border border-white/5" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full border border-white/5" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
              style={{
                background: "radial-gradient(ellipse at center, rgba(200,149,31,0.08) 0%, transparent 60%)",
              }}
            />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
              <span className="section-label text-gold-400">Join Our Family</span>
              <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
            </div>

            <h2 className="font-display text-white text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 max-w-3xl mx-auto leading-tight">
              Give Your Child the Education
              <span className="block text-gradient-gold">They Deserve</span>
            </h2>

            <p className="font-body text-white/65 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
              Admissions are now open for the 2024–25 academic year. Visit our school or contact us to learn more about the programs we offer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold shadow-gold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <polyline points="16 11 18 13 22 9"/>
                </svg>
                Apply for Admission
              </Link>
              <Link href="/about" className="btn-outline-white">
                Learn About Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                "Tamil Nadu Matriculation Board",
                "35+ Years of Excellence",
                "Cuddalore OT, Tamil Nadu",
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8951F" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span className="font-body text-white/60 text-sm">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
