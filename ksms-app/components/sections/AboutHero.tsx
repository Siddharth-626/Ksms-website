"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative bg-navy-gradient pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 bottom-0"
          style={{
            background: "radial-gradient(ellipse at 70% 50%, rgba(200,149,31,0.07) 0%, transparent 60%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 80H1440V30C1200 70 900 10 600 50C300 90 100 30 0 50V80Z" fill="#FAF8F4"/>
          </svg>
        </div>
      </div>

      <div className="container-max relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
            <span className="section-label text-gold-400">About Our School</span>
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
          </div>
          <h1 className="font-display text-white leading-tight mb-6" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
            35+ Years of Shaping
            <span className="block text-gradient-gold">Future Leaders</span>
          </h1>
          <p className="font-body text-white/65 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            From humble beginnings in 1989, KSMS has grown into one of Cuddalore District&apos;s most respected institutions,
            consistently producing academically excellent and well-rounded graduates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
