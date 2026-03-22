import { SectionShell } from '@/components/common/SectionShell';
import { stats } from '@/data/stats';
import { Counter } from '@/components/motion/Counter';

export function StatsSection() {
  return (
    <SectionShell>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="text-3xl font-bold text-ksms-deep">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
