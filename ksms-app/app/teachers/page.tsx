import type { Metadata } from "next";
import { teachers } from "@/data/teachers";
import TeacherCard from "@/components/ui/TeacherCard";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Our Teachers",
  description:
    "Meet the dedicated, qualified educators at Kamachi Shanmugam Matriculation Higher Secondary School who shape the future of every student.",
};

export default function TeachersPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-gradient pt-32 pb-24 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 60H1440V20C1100 50 700 0 400 30C200 50 100 10 0 30V60Z" fill="#FAF8F4"/>
          </svg>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" aria-hidden="true" />

        <div className="container-max relative text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
            <span className="section-label text-gold-400">Our Faculty</span>
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
          </div>
          <h1 className="font-display text-white leading-tight mb-6" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
            Meet the People Behind
            <span className="block text-gradient-gold">Every Student&apos;s Success</span>
          </h1>
          <p className="font-body text-white/65 text-lg max-w-xl mx-auto leading-relaxed">
            Our teachers are more than instructors — they are mentors, guides, and role models committed to
            bringing out the best in every child.
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionHeader
            label={`${teachers.length} Dedicated Educators`}
            title="Our Teaching Team"
            subtitle="Each member of our faculty brings deep expertise, years of experience, and genuine passion for education."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachers.map((teacher, i) => (
              <TeacherCard key={teacher.id} teacher={teacher} index={i} />
            ))}
          </div>

          {/* Placeholder note */}
          <div className="mt-12 bg-gold-50 border border-gold-200 rounded-2xl p-6 text-center">
            <p className="font-body text-gold-700 text-sm">
              <strong className="font-semibold">Note:</strong> Teacher profiles above are placeholder data.
              Replace with real faculty information by updating{" "}
              <code className="bg-gold-100 px-1.5 py-0.5 rounded text-xs">data/teachers.ts</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-parchment">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "8+", label: "Core Subject Teachers" },
              { value: "15+", label: "Avg. Years Experience" },
              { value: "100%", label: "Qualified (B.Ed./M.Ed.)" },
              { value: "Annual", label: "Training & Development" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-elegant">
                <p className="font-display text-4xl text-navy-900 font-bold mb-2">{stat.value}</p>
                <p className="font-body text-navy-700/65 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
