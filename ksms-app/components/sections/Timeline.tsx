"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/highlights";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Timeline() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <SectionHeader
          label="Our Journey"
          title="Milestones & Achievements"
          subtitle="Over three and a half decades, each chapter of KSMS's story reflects our unwavering commitment to student success."
          centered
        />

        <div className="relative">
          {/* Centre vertical line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-navy-200 via-gold-300 to-navy-200 -translate-x-1/2" aria-hidden="true" />

          <div className="space-y-8 md:space-y-0">
            {timeline.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`md:grid md:grid-cols-2 md:gap-8 items-center ${isEven ? "" : "md:[&>div:first-child]:order-last"}`}
                >
                  {/* Content card */}
                  <div className={isEven ? "md:text-right" : ""}>
                    <div className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 ${isEven ? "md:ml-auto md:mr-8" : "md:ml-8"} max-w-sm md:max-w-none`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-gold-gradient text-white font-body text-xs font-bold mb-3">
                        {item.year}
                      </span>
                      <h3 className="font-display text-navy-900 text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="font-body text-navy-700/65 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Centre dot — desktop only */}
                  <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
                    <div className="w-5 h-5 rounded-full bg-gold-gradient border-4 border-cream shadow-gold" />
                  </div>

                  {/* Spacer for opposite side */}
                  <div />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
