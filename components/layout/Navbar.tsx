import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/teachers', label: 'Teachers' },
  { href: '/first-grade', label: 'First Grade Institution' }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-bold tracking-wide text-ksms-deep sm:text-base">KSMS | Chennai</Link>
        <div className="hidden gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-700 transition hover:text-ksms-blue">
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="#" className="rounded-full bg-ksms-blue px-4 py-2 text-xs font-semibold text-white sm:text-sm">Admissions Open</Link>
      </nav>
    </header>
  );
}
