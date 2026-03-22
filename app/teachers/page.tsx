import { CTASection } from '@/components/common/CTASection';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { teachers } from '@/data/teachers';

export default function TeachersPage() {
  return (
    <>
      <SectionShell>
        <SectionHeading
          kicker="Faculty"
          title="Mentors Who Shape Character, Confidence, and Excellence"
          subtitle="Our teachers combine subject expertise with student-first mentoring for individual growth."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <article key={teacher.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-ksms-deep">{teacher.name}</h3>
              <p className="text-sm font-medium text-ksms-blue">{teacher.role}</p>
              <p className="mt-2 text-sm text-slate-600">{teacher.specialization}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-slate-500">Experience: {teacher.experience}</p>
            </article>
          ))}
        </div>
      </SectionShell>
      <CTASection />
    </>
  );
}
