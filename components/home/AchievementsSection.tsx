import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { achievements } from '@/data/achievements';

export function AchievementsSection() {
  return (
    <SectionShell>
      <SectionHeading title="Academic Excellence with Measurable Outcomes" kicker="Achievements" />
      <div className="grid gap-4 md:grid-cols-3">
        {achievements.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-ksms-deep">{item.title}</h3>
            <p className="mt-2 text-slate-600">{item.detail}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
