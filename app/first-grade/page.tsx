import { CTASection } from '@/components/common/CTASection';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';

const programs = [
  'Aptitude and entrance exam preparation',
  'College interview and communication training',
  'Career stream counseling and profile building',
  'Placement-oriented foundation modules'
];

export default function FirstGradeInstitutionPage() {
  return (
    <>
      <SectionShell>
        <SectionHeading
          kicker="First Grade Institution"
          title="Post-12th Training for Top College Pathways"
          subtitle="A dedicated initiative that prepares students with clarity, confidence, and strategic guidance for higher education success."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {programs.map((item) => (
            <article key={item} className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">{item}</article>
          ))}
        </div>
      </SectionShell>
      <CTASection />
    </>
  );
}
