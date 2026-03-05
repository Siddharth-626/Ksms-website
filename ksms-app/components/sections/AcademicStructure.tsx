"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const levels = [
  {
    level: "Primary",
    classes: "LKG – Class 5",
    color: "bg-blue-50 border-blue-200",
    accent: "#3B82F6",
    description: "Strong foundational learning with emphasis on language, numeracy, and creativity.",
    features: ["Tamil & English Medium", "Activity-based learning", "Regular reading programs"],
  },
  {
    level: "Middle School",
    classes: "Class 6 – 8",
    color: "bg-gold-50 border-gold-200",
    accent: "#C8951F",
    description: "Broadening knowledge base with deeper subject engagement and skill development.",
    features: ["Science experiments", "Tamil culture & arts", "Leadership programs"],
  },
  {
    level: "High School",
    classes: "Class 9 – 10 (SSLC)",
    color: "bg-navy-50 border-navy-200",
    accent: "#0F3570",
    description: "Intensive board preparation with conceptual mastery and examination readiness.",
    features: ["Special coaching classes", "Board exam strategy", "Career counselling"],
  },
  {
    level: "Higher Secondary",
    classes: "+1 & +2 (HSC)",
    color: "bg-emerald-50 border-emerald-200",
    accent: "#10B981",
    description: "Specialised Science and Commerce streams with full focus on board results and future readiness.",
    features: ["Science & Commerce streams", "Lab practicals", "College entrance coaching"],
  },
];

export default function AcademicStructure() {
  return (
    <section className="section-padding bg-parchment">
      <div className="container-max">
        <SectionHeader
          label="Academic Structure"
          title="A Complete Educational Journey"
          subtitle="From kindergarten through Higher Secondary, our structured programmes ensure seamless progression with consistent quality at every stage."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {levels.map((level, i) => (
            <motion.div
              key={level.level}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-3xl border-2 p-8 ${level.color} hover:shadow-card transition-shadow duration-300`}
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-display text-navy-900 text-xl font-semibold">{level.level}</h3>
                  <p className="font-body text-sm mt-1" style={{ color: level.accent }}>
                    {level.classes}
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-display font-bold"
                  style={{ background: level.accent }}
                >
                  {i + 1}
                </div>
              </div>

              <p className="font-body text-navy-700/70 text-sm leading-relaxed mb-5">
                {level.description}
              </p>

              <ul className="space-y-2">
                {level.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 font-body text-navy-700/80 text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={level.accent} strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
