import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { testimonials } from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <SectionShell>
      <SectionHeading title="What Parents Say" kicker="Testimonials" />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-slate-700">“{testimonial.quote}”</p>
            <footer className="mt-4 text-sm font-semibold text-ksms-deep">{testimonial.parentName} · {testimonial.childGrade}</footer>
          </blockquote>
        ))}
      </div>
    </SectionShell>
  );
}
