import Link from 'next/link';
import { navLinks, site } from '../data';

export default function Footer() {
  return (
    <footer className="bg-aura-ink px-5 py-14 text-aura-ivory md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-4xl font-semibold">Studio Aura</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-aura-ivory/62">
            Peluqueria local premium en Boadilla del Monte: color cuidado, cortes con criterio y una experiencia serena.
          </p>
        </div>
        <div>
          <p className="font-bold">Enlaces</p>
          <div className="mt-4 grid gap-2 text-sm text-aura-ivory/64">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-aura-gold">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold">Social</p>
          <div className="mt-4 grid gap-2 text-sm text-aura-ivory/64">
            <a href="#" className="transition hover:text-aura-gold">Instagram</a>
            <a href="#" className="transition hover:text-aura-gold">TikTok</a>
            <a href="#" className="transition hover:text-aura-gold">Google Reviews</a>
          </div>
        </div>
        <div>
          <p className="font-bold">Contacto</p>
          <p className="mt-4 text-sm leading-7 text-aura-ivory/64">
            {site.phone}<br />
            {site.email}<br />
            {site.hours[0]}<br />
            {site.hours[1]}
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-aura-ivory/42 sm:flex-row sm:items-center sm:justify-between">
        <p>Demo comercial lista para Vercel.</p>
        <p>Studio Aura, {site.shortAddress}</p>
      </div>
    </footer>
  );
}
