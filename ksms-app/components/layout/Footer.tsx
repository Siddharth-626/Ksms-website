import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "First Grade Institution", href: "/first-grade" },
  { label: "Contact Us", href: "/contact" },
];

const quickInfo = [
  { label: "Admissions", description: "Open for 2024-25 academic year" },
  { label: "Streams", description: "Science, Commerce, Arts" },
  { label: "Medium", description: "Tamil & English Medium" },
  { label: "Classes", description: "LKG to +2 (Higher Secondary)" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      {/* Gold top border accent */}
      <div className="h-1 bg-gold-gradient" />

      <div className="container-max py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-gold-400 font-display font-bold text-xl">K</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-tight">
                  Kamachi Shanmugam Matriculation
                </p>
                <p className="font-display text-white/60 text-sm leading-tight">
                  Higher Secondary School
                </p>
              </div>
            </div>
            <p className="font-body text-white/65 text-sm leading-relaxed mb-6 max-w-xs">
              Nurturing excellence in academics, skills, and sports since 1989.
              Shaping tomorrow&apos;s leaders in Cuddalore OT, Tamil Nadu.
            </p>
            <div className="flex items-center gap-2 text-white/60 text-sm font-body">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              Cuddalore OT, Tamil Nadu – 607 001
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white text-lg mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-white/65 text-sm hover:text-gold-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School Info */}
          <div>
            <h3 className="font-display font-semibold text-white text-lg mb-5">
              School Info
            </h3>
            <ul className="space-y-4">
              {quickInfo.map((item) => (
                <li key={item.label}>
                  <p className="font-body font-semibold text-white/90 text-sm">{item.label}</p>
                  <p className="font-body text-white/55 text-xs mt-0.5">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Kamachi Shanmugam Matriculation Higher Secondary School.
            All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/40 text-xs font-body">
            <span>Affiliated to the Tamil Nadu Matriculation Board</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
