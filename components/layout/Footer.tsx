export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-ksms-deep text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h4 className="text-lg font-semibold">KSMS – Kamaraj Higher Secondary School</h4>
          <p className="mt-2 text-sm text-slate-300">Matriculation School, Chennai</p>
        </div>
        <div>
          <h5 className="font-semibold">Quick Actions</h5>
          <ul className="mt-2 space-y-1 text-sm text-slate-300">
            <li>Admissions Open</li>
            <li>Book Campus Visit</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Trust Indicators</h5>
          <ul className="mt-2 space-y-1 text-sm text-slate-300">
            <li>100% Results (5 years)</li>
            <li>50/50 Academics + Sports Focus</li>
            <li>Skill-Based Learning Culture</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
