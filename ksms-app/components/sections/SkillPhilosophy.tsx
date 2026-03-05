"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const skills = [
  { title: "Critical Thinking", icon: "🧠", description: "Students learn to question, analyse, and reason — skills that serve them far beyond the classroom." },
  { title: "Communication", icon: "🗣️", description: "Both Tamil and English communication are developed through debates, elocution, and presentations." },
  { title: "Problem Solving", icon: "🔍", description: "Real-world problem-solving exercises train students to apply knowledge practically." },
  { title: "Creativity", icon: "🎨", description: "Arts, crafts, and creative projects ensure right-brain development alongside academics." },
  { title: "Digital Literacy", icon: "💻", description: "Computer science and technology education prepares students for a digital future." },
  { title: "Leadership", icon: "🌟", description: "Student councils, event management, and team activities build natural leadership qualities." },
];

export default function SkillPhilosophy() {
  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-gold-100/40 blur-3xl -translate-y-1/2" />
      </div>

      <div className="container-max relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              label="Skill-Based Philosophy"
              title="Learning That Lasts a Lifetime"
              subtitle="At KSMS, we believe rote memorisation alone doesn't prepare students for the real world. Our curriculum balances board knowledge with practical, transferable skills."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-navy-900 rounded-2xl p-6 flex gap-4 items-start"
            >
              <span className="text-3xl flex-shrink-0">💡</span>
              <div>
                <h4 className="font-display text-white text-lg font-semibold mb-2">Our Approach</h4>
                <p className="font-body text-white/65 text-sm leading-relaxed">
                  Every lesson is designed to teach the &ldquo;why&rdquo; behind the &ldquo;what.&rdquo; Students who understand
                  concepts deeply can adapt, innovate, and succeed in any environment they face after school.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-5 shadow-elegant hover:shadow-card transition-all duration-300"
              >
                <span className="text-2xl block mb-3">{skill.icon}</span>
                <h4 className="font-display text-navy-900 font-semibold text-base mb-2">{skill.title}</h4>
                <p className="font-body text-navy-700/60 text-xs leading-relaxed">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
