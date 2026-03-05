"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

// Placeholder gallery items with different aspect ratios for masonry feel
const galleryItems = [
  { id: 1, label: "School Building", bg: "from-navy-800 to-navy-600", span: "col-span-2 row-span-2", emoji: "🏫" },
  { id: 2, label: "Sports Day", bg: "from-gold-700 to-gold-500", span: "col-span-1 row-span-1", emoji: "🏆" },
  { id: 3, label: "Science Lab", bg: "from-navy-700 to-navy-500", span: "col-span-1 row-span-1", emoji: "🔬" },
  { id: 4, label: "Classroom", bg: "from-gold-800 to-gold-600", span: "col-span-1 row-span-2", emoji: "📚" },
  { id: 5, label: "Annual Day", bg: "from-navy-900 to-navy-700", span: "col-span-1 row-span-1", emoji: "🎭" },
  { id: 6, label: "Cricket Team", bg: "from-gold-600 to-gold-400", span: "col-span-1 row-span-1", emoji: "🏏" },
  { id: 7, label: "Library", bg: "from-navy-600 to-navy-400", span: "col-span-1 row-span-1", emoji: "📖" },
  { id: 8, label: "Assembly", bg: "from-gold-700 to-gold-500", span: "col-span-1 row-span-1", emoji: "🎤" },
];

export default function Gallery() {
  return (
    <section className="section-padding bg-parchment">
      <div className="container-max">
        <SectionHeader
          label="Campus Life"
          title="Life at KSMS School"
          subtitle="From classrooms to cricket fields — a glimpse into the vibrant world of our students."
          centered
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[180px] gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className={`${item.span} rounded-2xl overflow-hidden relative cursor-pointer group shadow-card`}
            >
              {/* Gradient background (replace with Image when real photos available) */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.bg} transition-all duration-300 group-hover:brightness-110`} />

              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
                <span className="font-display font-semibold text-sm md:text-base text-white/90">
                  {item.label}
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-navy-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center font-body text-navy-700/50 text-sm mt-6"
        >
          Photos from our campus, events, and sports activities will be displayed here
        </motion.p>
      </div>
    </section>
  );
}
