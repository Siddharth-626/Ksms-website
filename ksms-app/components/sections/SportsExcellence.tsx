"use client";

import { motion } from "framer-motion";
import { sportCategories } from "@/data/highlights";
import SectionHeader from "@/components/ui/SectionHeader";

export default function SportsExcellence() {
  return (
    <section className="section-padding bg-navy-gradient relative overflow-hidden">
      {/* Decorative arcs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full border border-white/5 -translate-y-1/2" />
        <div className="absolute top-1/2 -right-16 w-64 h-64 rounded-full border border-white/8 -translate-y-1/2" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full border border-white/5" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
      </div>

      <div className="container-max relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Header and description */}
          <div>
            <SectionHeader
              label="Sports Excellence"
              title="Champions in the Making"
              subtitle="Athletics is at the heart of KSMS. Our students don't just study — they compete, win, and grow through sport, developing discipline, teamwork, and resilience."
              light
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-4 mt-8"
            >
              {[
                { icon: "🏆", text: "District-level champions across multiple sports" },
                { icon: "👨‍🏫", text: "Dedicated trained coaches for each sport" },
                { icon: "🏟️", text: "Well-maintained sports grounds and facilities" },
                { icon: "📅", text: "Annual sports day celebrating achievements" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="font-body text-white/75 text-base">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Sports Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {sportCategories.map((sport, i) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white/8 border border-white/15 rounded-2xl p-5 text-center hover:bg-white/15 transition-all duration-300 cursor-default"
              >
                <span className="text-4xl block mb-3" role="img" aria-label={sport.name}>
                  {sport.icon}
                </span>
                <h4 className="font-display text-white font-semibold text-base mb-1.5">
                  {sport.name}
                </h4>
                <p className="font-body text-white/50 text-xs leading-relaxed">
                  {sport.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
