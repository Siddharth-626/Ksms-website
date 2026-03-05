"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const programs = [
  {
    title: "Undergraduate Correspondence Degrees",
    icon: "🎓",
    description:
      "Accredited correspondence degree programmes for students who want to continue education while working or pursuing other goals. Available in B.A., B.Com, and B.Sc. streams.",
    highlights: ["Flexible schedule", "Recognised university affiliation", "Examination guidance"],
  },
  {
    title: "Placement-Oriented Training",
    icon: "💼",
    description:
      "Practical training programmes aligned with industry requirements. Students are coached in resume writing, interview skills, and industry-specific knowledge.",
    highlights: ["Mock interviews", "Industry mentors", "Job placement assistance"],
  },
  {
    title: "Career Development Workshops",
    icon: "🌱",
    description:
      "Workshops and seminars on entrepreneurship, communication, digital literacy, and professional growth — equipping graduates for the modern workplace.",
    highlights: ["Communication skills", "Digital skills", "Entrepreneurship basics"],
  },
  {
    title: "Competitive Exam Coaching",
    icon: "📋",
    description:
      "Focused coaching for government sector exams including TNPSC, Banking exams, and Railway recruitment — giving students a clear pathway to secure employment.",
    highlights: ["TNPSC coaching", "Banking exams", "Staff selection coaching"],
  },
];

const steps = [
  { step: "1", title: "Enrol in Programme", desc: "Choose your preferred stream — degree, placement, or career training." },
  { step: "2", title: "Attend Classes", desc: "Flexible scheduling accommodates students who are also working." },
  { step: "3", title: "Complete Training", desc: "Intensive practical sessions with expert faculty and industry mentors." },
  { step: "4", title: "Placement Support", desc: "Our team actively assists with job applications and campus drives." },
];

export default function FirstGradeContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-gradient pt-32 pb-24 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 60H1440V15C1100 45 700 0 400 25C200 45 100 5 0 25V60Z" fill="#FAF8F4"/>
          </svg>
        </div>
        <div className="container-max relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
                <span className="section-label text-gold-400">Post-Secondary Programme</span>
              </div>
              <h1 className="font-display text-white leading-tight mb-6" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
                First Grade Institution —
                <span className="block text-gradient-gold">Your Bridge to a Career</span>
              </h1>
              <p className="font-body text-white/65 text-lg leading-relaxed mb-8 max-w-xl">
                After completing +2, KSMS First Grade Institution provides structured training, degree programmes,
                and placement support to help young graduates launch successful careers.
              </p>
              <Link href="/contact" className="btn-gold shadow-gold">
                Enrol Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionHeader
            label="What We Offer"
            title="Programmes Designed for Your Future"
            subtitle="Whether you want a degree, a government job, or a corporate career — we have a programme tailored for you."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="flex items-start gap-5">
                  <span className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {program.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-navy-900 text-xl font-semibold mb-3">{program.title}</h3>
                    <p className="font-body text-navy-700/65 text-sm leading-relaxed mb-4">{program.description}</p>
                    <ul className="space-y-1.5">
                      {program.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 font-body text-navy-700/80 text-sm">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8951F" strokeWidth="2.5" strokeLinecap="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-parchment">
        <div className="container-max">
          <SectionHeader label="How It Works" title="Your Journey with Us" centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-navy-200 via-gold-300 to-navy-200 z-0" aria-hidden="true" />
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative z-10 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-navy-gradient border-4 border-parchment text-white font-display font-bold text-lg flex items-center justify-center mx-auto mb-4 shadow-elegant">
                  {step.step}
                </div>
                <h4 className="font-display text-navy-900 font-semibold text-lg mb-2">{step.title}</h4>
                <p className="font-body text-navy-700/65 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-navy-gradient rounded-4xl overflow-hidden px-8 md:px-16 py-16 text-center"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
            <div className="relative">
              <span className="text-5xl block mb-5">🎓</span>
              <h2 className="font-display text-white text-3xl md:text-4xl font-semibold mb-4">
                Ready to Begin Your
                <span className="block text-gradient-gold">Professional Journey?</span>
              </h2>
              <p className="font-body text-white/65 text-base mb-8 max-w-md mx-auto leading-relaxed">
                Contact us today to learn about available programmes, eligibility requirements, and enrolment dates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-gold shadow-gold">Contact for Admission</Link>
                <Link href="/about" className="btn-outline-white">Learn More About Us</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
