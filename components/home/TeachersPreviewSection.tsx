import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { teachers } from '@/data/teachers';

export function TeachersPreviewSection() {
  return (
    <SectionShell>
      <SectionHeading title="Highly Trained Teachers, Individual Student Focus" kicker="Faculty" />
      <div className="grid gap-4 md:grid-cols-2">
        {teachers.slice(0, 4).map((teacher) => (
          <div key={teacher.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h4 className="text-lg font-semibold text-ksms-deep">{teacher.name}</h4>
            <p className="text-sm text-ksms-blue">{teacher.role}</p>
            <p className="mt-2 text-sm text-slate-600">{teacher.specialization}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
