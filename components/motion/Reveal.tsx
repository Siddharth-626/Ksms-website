'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { fadeUp } from '@/lib/animations';

export function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
      {children}
    </motion.div>
  );
}
