"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Teacher } from "@/types";

interface TeacherCardProps {
  teacher: Teacher;
  index?: number;
}

export default function TeacherCard({ teacher, index = 0 }: TeacherCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="card-base overflow-hidden group cursor-default"
    >
      {/* Photo area */}
      <div className="relative h-52 bg-gradient-to-br from-navy-900 to-navy-700 overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-20 h-20 rounded-full border-2 border-white/30" />
          <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border border-white/20" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white/30 shadow-xl">
            <Image
              src={teacher.photoUrl}
              alt={`Photo of ${teacher.name}`}
              fill
              className="object-cover"
              sizes="112px"
            />
          </div>
        </div>

        {/* Gold accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-gradient transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-display text-xl text-navy-900 font-semibold mb-1 leading-tight">
          {teacher.name}
        </h3>
        <p className="text-gold-500 font-body font-semibold text-sm mb-3">
          {teacher.subject}
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-navy-50 flex items-center justify-center flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0F3570" strokeWidth="2" strokeLinecap="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <span className="font-body text-navy-700/80 text-sm">{teacher.qualification}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gold-50 flex items-center justify-center flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A67918" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <span className="font-body text-navy-700/80 text-sm">
              {teacher.experience} {teacher.experience === 1 ? "year" : "years"} experience
            </span>
          </div>
        </div>

        {teacher.bio && (
          <p className="font-body text-navy-700/60 text-xs mt-4 leading-relaxed border-t border-navy-100 pt-4">
            {teacher.bio}
          </p>
        )}
      </div>
    </motion.div>
  );
}
