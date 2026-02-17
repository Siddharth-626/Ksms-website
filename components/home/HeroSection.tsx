'use client';

import { motion } from 'framer-motion';
import { SectionShell } from '@/components/common/SectionShell';

export function HeroSection() {
  return (
    <SectionShell className="relative overflow-hidden pt-20">
      <motion.div
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 -z-10 rounded-3xl bg-[linear-gradient(120deg,#f8fbff,#eaf2ff,#fff7ea)] bg-[length:200%_200%]"
      />
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="inline-block rounded-full bg-ksms-gold/15 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ksms-gold">Trusted by Parents in Chennai</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-ksms-deep sm:text-5xl">Academic Strength. Sports Dominance. Future-Ready Students.</h1>
          <p className="mt-5 text-lg text-slate-600">KSMS builds skill-focused learners with 100% result consistency, high-performance sports training, and exceptional mentoring.</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-ksms-deep">Why Parents Choose KSMS</h3>
          <ul className="mt-4 space-y-3 text-slate-700">
            <li>• 100% results for the last 5 years</li>
            <li>• Chrysalis curriculum for Grade 1–5</li>
            <li>• Matriculation pathway for Grade 6–12</li>
            <li>• 50% academics + 50% sports philosophy</li>
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
