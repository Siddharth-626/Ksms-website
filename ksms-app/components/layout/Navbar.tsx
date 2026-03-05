"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Teachers", href: "/teachers" },
  { label: "First Grade", href: "/first-grade" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-elegant"
            : "bg-transparent"
        }`}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="KSMS School Home">
              <div className="w-11 h-11 rounded-xl bg-navy-gradient flex items-center justify-center shadow-elegant flex-shrink-0">
                <span className="text-gold-400 font-display font-bold text-lg leading-none">K</span>
              </div>
              <div className="hidden sm:block">
                <p className={`font-display font-bold text-base leading-tight transition-colors duration-300 ${
                  isScrolled ? "text-navy-900" : "text-white"
                }`}>
                  KSMS School
                </p>
                <p className={`font-body text-xs font-medium leading-tight transition-colors duration-300 ${
                  isScrolled ? "text-navy-700/60" : "text-white/70"
                }`}>
                  Cuddalore OT, Tamil Nadu
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-full font-body font-semibold text-sm transition-all duration-200 ${
                      isActive
                        ? isScrolled
                          ? "text-navy-900 bg-navy-50"
                          : "text-white bg-white/15"
                        : isScrolled
                        ? "text-navy-700 hover:text-navy-900 hover:bg-navy-50"
                        : "text-white/85 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold-400"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className={`hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-body font-semibold text-sm transition-all duration-200 ${
                  isScrolled
                    ? "bg-navy-900 text-white hover:bg-navy-700"
                    : "bg-white text-navy-900 hover:bg-gold-50"
                }`}
              >
                Admissions Open
              </Link>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl transition-colors duration-200 ${
                  isScrolled ? "text-navy-900 hover:bg-navy-50" : "text-white hover:bg-white/10"
                }`}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block w-5 h-0.5 bg-current origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="block w-5 h-0.5 bg-current"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block w-5 h-0.5 bg-current origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-navy-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-navy-gradient flex items-center justify-center">
                    <span className="text-gold-400 font-display font-bold text-base">K</span>
                  </div>
                  <span className="font-display font-bold text-navy-900 text-sm">KSMS School</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-navy-50 text-navy-700 transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M2 2l12 12M14 2L2 14" />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col px-4 py-4 gap-1 flex-1" aria-label="Mobile navigation">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-body font-semibold text-base transition-all duration-200 ${
                          isActive
                            ? "bg-navy-900 text-white"
                            : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                        }`}
                      >
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                        )}
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="px-4 py-6 border-t border-navy-100">
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                >
                  Admissions Open
                </Link>
                <p className="text-center text-navy-700/50 text-xs mt-3 font-body">
                  2024–25 Admissions Now Open
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
