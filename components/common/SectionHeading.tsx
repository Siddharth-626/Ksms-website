export function SectionHeading({ title, subtitle, kicker }: { title: string; subtitle?: string; kicker?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      {kicker && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-ksms-gold">{kicker}</p>}
      <h2 className="text-3xl font-bold text-ksms-deep sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-slate-600 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
