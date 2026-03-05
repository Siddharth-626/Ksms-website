import Link from "next/link";
import { featuredTeachers } from "@/data/teachers";
import TeacherCard from "@/components/ui/TeacherCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function TeacherHighlights() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeader
            label="Expert Faculty"
            title="Meet Our Dedicated Teachers"
            subtitle="Qualified, experienced, and passionate educators committed to every student's growth."
          />
          <Link
            href="/teachers"
            className="btn-outline flex-shrink-0 self-start md:self-auto"
          >
            View All Teachers
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTeachers.map((teacher, i) => (
            <TeacherCard key={teacher.id} teacher={teacher} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
