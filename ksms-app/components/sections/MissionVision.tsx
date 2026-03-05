"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

export default function MissionVision() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <SectionHeader
          label="Purpose & Direction"
          title="Our Mission & Vision"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-navy-gradient rounded-3xl p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full border border-white/5" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8B241" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="6"/>
                  <circle cx="12" cy="12" r="2"/>
                </svg>
              </div>
              <h3 className="font-display text-white text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="font-body text-white/70 text-base leading-relaxed">
                To provide a holistic, values-driven education that empowers every student to achieve
                academic excellence, develop practical skills, and become a responsible, confident
                contributor to society — while honouring the traditions and culture of Tamil Nadu.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-card relative overflow-hidden border-t-4 border-gold-500"
          >
            <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full border border-navy-100" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-navy-50 flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3570" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/>
                  <path d="M8 2v16M16 6v16"/>
                </svg>
              </div>
              <h3 className="font-display text-navy-900 text-2xl font-semibold mb-4">Our Vision</h3>
              <p className="font-body text-navy-700/70 text-base leading-relaxed">
                To be the premier educational institution in Cuddalore District — recognised for producing
                graduates who excel academically, lead ethically, embrace continuous learning, and make
                a meaningful positive impact in their families, communities, and professions.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 bg-parchment rounded-3xl p-8 md:p-10"
        >
          <h3 className="font-display text-navy-900 text-2xl font-semibold mb-8 text-center">Our Core Values</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { emoji: "📚", value: "Academic Rigour", desc: "Excellence in every subject" },
              { emoji: "🌱", value: "Holistic Growth", desc: "Mind, body, and character" },
              { emoji: "🤝", value: "Integrity", desc: "Honesty and responsibility" },
              { emoji: "🌟", value: "Innovation", desc: "Skill-first, future-ready" },
            ].map((item) => (
              <div key={item.value} className="text-center">
                <span className="text-4xl block mb-3">{item.emoji}</span>
                <h4 className="font-display text-navy-900 font-semibold text-base mb-1">{item.value}</h4>
                <p className="font-body text-navy-700/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
