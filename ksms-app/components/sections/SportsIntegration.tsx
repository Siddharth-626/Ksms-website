"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

export default function SportsIntegration() {
  return (
    <section className="section-padding bg-navy-gradient relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
          <path d="M0 60H1440V20C1100 50 700 0 400 30C200 50 100 10 0 30V60Z" fill="#FAF8F4"/>
        </svg>
      </div>

      <div className="container-max relative">
        <SectionHeader
          label="Sports Integration"
          title="Sports is Not Extra — It's Essential"
          subtitle="Physical education is a core part of our curriculum, not an afterthought. We believe sport builds character that academics alone cannot."
          centered
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {[
            {
              title: "Discipline & Focus",
              icon: "🎯",
              description:
                "Regular sports training teaches students punctuality, discipline, and how to stay focused under pressure — qualities that directly improve academic performance.",
            },
            {
              title: "Team Spirit",
              icon: "🤝",
              description:
                "Team sports develop cooperation, empathy, leadership, and the ability to work toward shared goals — essential life and workplace skills.",
            },
            {
              title: "Physical Wellness",
              icon: "💪",
              description:
                "A healthy body supports a healthy mind. Our daily physical activity programmes keep students energetic, focused, and mentally sharp for studies.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/8 border border-white/15 rounded-3xl p-8 text-center hover:bg-white/12 transition-colors duration-300"
            >
              <span className="text-5xl block mb-5">{item.icon}</span>
              <h3 className="font-display text-white text-xl font-semibold mb-4">{item.title}</h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
