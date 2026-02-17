import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { sports } from '@/data/sports';

export function SportsSection() {
  return (
    <SectionShell>
      <SectionHeading
        title="Sports Excellence: Equal Priority with Academics"
        subtitle="Daily sports allocation builds discipline, fitness, and leadership."
        kicker="#1 Sports Curriculum Focus"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sports.map((sport) => (
          <div key={sport.name} className="rounded-2xl bg-ksms-surface p-5">
            <h4 className="font-semibold text-ksms-deep">{sport.name}</h4>
            <p className="mt-2 text-sm text-slate-600">{sport.description}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
