import Link from 'next/link';
import { fadeUp, motion, stagger } from './Motion';

export default function PageHero({ eyebrow, title, text, ctaLabel, ctaHref, children }) {
  return (
    <section className="relative overflow-hidden px-5 py-16 md:px-8 md:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_0%,rgba(216,168,162,0.26),transparent_28rem)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end"
      >
        <div>
          <motion.span variants={fadeUp} className="text-xs font-bold uppercase tracking-[0.3em] text-aura-gold">
            {eyebrow}
          </motion.span>
          <motion.h1 variants={fadeUp} className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.96] text-aura-ink md:text-7xl">
            {title}
          </motion.h1>
        </div>
        <motion.div variants={fadeUp} className="max-w-2xl lg:justify-self-end">
          <p className="text-lg leading-8 text-aura-taupe md:text-xl">{text}</p>
          {ctaLabel && ctaHref ? (
            <Link
              href={ctaHref}
              className="mt-8 inline-flex rounded-full bg-aura-ink px-7 py-4 font-bold text-aura-ivory shadow-soft transition hover:-translate-y-1 hover:bg-aura-gold hover:text-aura-ink"
            >
              {ctaLabel}
            </Link>
          ) : null}
        </motion.div>
      </motion.div>
      {children}
    </section>
  );
}
