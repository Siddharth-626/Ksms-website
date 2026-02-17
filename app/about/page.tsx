import { CTASection } from '@/components/common/CTASection';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';

export default function AboutPage() {
  return (
    <>
      <SectionShell>
        <SectionHeading
          kicker="About KSMS"
          title="A Parent-Trusted Institution for Academic and Skill Development"
          subtitle="KSMS blends modern pedagogy with strong values, helping students excel in academics, sports, and life skills."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-ksms-deep">Academic Pathway</h3>
            <p className="mt-2 text-slate-600">Grade 1–5 follows Chrysalis (CBSE-based advanced syllabus). Grade 6–12 follows Matriculation syllabus with concept clarity and exam confidence.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-ksms-deep">Learning Philosophy</h3>
            <p className="mt-2 text-slate-600">Our focus is skill-based learning over memorization, helping students think critically, communicate clearly, and grow responsibly.</p>
          </article>
        </div>
      </SectionShell>
      <CTASection />
    </>
  );
}
