import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';

export function MissionVisionSection() {
  return (
    <SectionShell>
      <SectionHeading title="Mission & Vision" kicker="Future-Focused" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h3 className="text-xl font-semibold text-ksms-deep">Mission</h3>
          <p className="mt-2 text-slate-600">To create skill-driven, value-grounded students through strong academics, daily sports discipline, and personalized mentorship.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h3 className="text-xl font-semibold text-ksms-deep">Vision</h3>
          <p className="mt-2 text-slate-600">To be Chennai's benchmark institution for holistic excellence where every child thrives in classroom, field, and future career pathways.</p>
        </div>
      </div>
    </SectionShell>
  );
}
