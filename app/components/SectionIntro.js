import { fadeUp, motion, viewportOnce } from './Motion';

export default function SectionIntro({ eyebrow, title, text, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'mx-auto text-center';
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`mb-12 max-w-3xl ${alignment}`}
    >
      <span className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">{eyebrow}</span>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-aura-ink md:text-6xl">{title}</h2>
      {text ? <p className="mt-5 max-w-2xl text-base leading-8 text-aura-taupe md:text-lg">{text}</p> : null}
    </motion.div>
  );
}
