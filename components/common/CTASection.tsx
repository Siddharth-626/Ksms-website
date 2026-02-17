import Link from 'next/link';
import { SectionShell } from './SectionShell';

export function CTASection() {
  return (
    <SectionShell>
      <div className="glass rounded-2xl p-8 md:flex md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-ksms-gold">Admissions Open</p>
          <h3 className="mt-2 text-2xl font-bold text-ksms-deep">Build Your Child's Future with KSMS</h3>
          <p className="mt-2 text-slate-600">Book a campus visit and experience our academic and sports excellence first-hand.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
          <Link href="#" className="rounded-full bg-ksms-blue px-5 py-3 text-sm font-semibold text-white">Book Campus Visit</Link>
          <Link href="#" className="rounded-full border border-ksms-blue px-5 py-3 text-sm font-semibold text-ksms-blue">Contact Us</Link>
        </div>
      </div>
    </SectionShell>
  );
}
