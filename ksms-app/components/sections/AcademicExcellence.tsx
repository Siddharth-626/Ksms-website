"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const pillars = [
  {
    number: "01",
    title: "Structured Curriculum",
    description:
      "Following the Tamil Nadu Matriculation Board syllabus with additional enrichment programs designed to prepare students beyond standard requirements.",
  },
  {
    number: "02",
    title: "Personalised Attention",
    description:
      "Small class sizes ensure every student receives individual guidance. Teachers track progress consistently and provide one-on-one support.",
  },
  {
    number: "03",
    title: "Regular Assessments",
    description:
      "Monthly tests, quarterly exams, and model examinations prepare students thoroughly for board examinations with zero surprises.",
  },
  {
    number: "04",
    title: "Result-Oriented Teaching",
    description:
      "Our teaching methodology combines concept clarity with exam strategy — producing consistent top-scorers year after year.",
  },
];

export default function AcademicExcellence() {
  return (
    <section className="section-padding bg-parchment relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-100 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-100 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-max relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <SectionHeader
              label="Academic Excellence"
              title="Built for Results, Focused on Understanding"
              subtitle="Year after year, KSMS students achieve exceptional board examination results. Our structured learning system ensures that every student masters each concept before moving forward."
            />

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center gap-4 p-5 bg-navy-900 rounded-2xl mb-6"
            >
              <div className="text-center flex-shrink-0">
                <p className="font-display text-4xl font-bold text-gold-400">98%</p>
                <p className="font-body text-white/60 text-xs mt-1">Board Pass Rate</p>
              </div>
              <div className="w-px h-12 bg-white/15" />
              <p className="font-body text-white/75 text-sm leading-relaxed">
                Consistent 98%+ pass rate in HSC Board Examinations for the past 5 years, with numerous district toppers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-3"
            >
              {["Science Stream", "Commerce Stream", "Tamil & English Medium", "Board Aligned Syllabus"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white rounded-full font-body text-navy-700 text-sm font-medium shadow-elegant border border-navy-100"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — pillars */}
          <div className="space-y-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl p-6 shadow-elegant hover:shadow-card transition-shadow duration-300 flex gap-5 items-start group"
              >
                <span className="font-display text-3xl font-bold text-gold-300 group-hover:text-gold-500 transition-colors duration-300 flex-shrink-0 leading-none mt-1">
                  {pillar.number}
                </span>
                <div>
                  <h4 className="font-display text-lg text-navy-900 font-semibold mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="font-body text-navy-700/65 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
