'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navLinks } from '../data';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-aura-gold/15 bg-aura-ivory/88 shadow-soft backdrop-blur-xl' : 'border-transparent bg-aura-ivory/68 backdrop-blur-md'
      } border-b`}
    >
      <nav className="mx-auto flex h-[var(--navbar-height)] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Ir al inicio de Studio Aura">
          <span className="grid size-11 place-items-center rounded-full border border-aura-gold/35 bg-white/70 font-display text-2xl font-semibold text-aura-gold shadow-soft transition group-hover:-rotate-6 group-hover:scale-105">
            A
          </span>
          <span>
            <span className="block font-display text-2xl font-semibold leading-none tracking-wide text-aura-ink">Studio Aura</span>
            <span className="hidden text-[0.64rem] uppercase tracking-[0.34em] text-aura-taupe sm:block">Hair atelier</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-semibold transition ${
                  active ? 'text-aura-ink' : 'text-aura-ink/62 hover:text-aura-ink'
                }`}
              >
                {link.label}
                {active ? <span className="absolute -bottom-3 left-1/2 h-px w-6 -translate-x-1/2 bg-aura-gold" /> : null}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contacto"
            className="hidden rounded-full bg-aura-ink px-5 py-3 text-sm font-bold text-aura-ivory shadow-soft transition hover:-translate-y-0.5 hover:bg-aura-gold hover:text-aura-ink sm:inline-flex"
          >
            Reservar cita
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Abrir menu de navegacion"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-full border border-aura-gold/25 bg-white/70 px-4 py-2 text-sm font-bold text-aura-ink shadow-soft lg:hidden"
          >
            Menu
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="overflow-hidden border-t border-aura-gold/10 bg-aura-ivory/96 backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-3 py-3 text-sm font-bold transition ${
                pathname === link.href ? 'bg-aura-blush/40 text-aura-ink' : 'text-aura-ink/72 hover:bg-aura-blush/35'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contacto" className="mt-2 rounded-full bg-aura-ink px-5 py-3 text-center text-sm font-bold text-aura-ivory">
            Reservar cita
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
