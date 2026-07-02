import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import { fadeUp, motion, stagger } from '../components/Motion';
import { testimonials } from '../data';

export const metadata = {
  title: 'Opiniones | Studio Aura',
  description: 'Opiniones de clientas de Studio Aura sobre coloracion, corte, tratamientos y peinados.'
};

export default function OpinionsPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Opiniones"
          title="Comentarios con detalle, como se habla de una experiencia real."
          text="Testimonios demo con tono editorial para transmitir confianza, resultado y trato sin caer en frases vacias."
        />
        <section className="px-5 pb-20 md:px-8 md:pb-28">
          <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.article key={item.name} variants={fadeUp} whileHover={{ y: -6 }} className={`testimonial-card ${index === 0 ? 'lg:col-span-2' : ''}`}>
                <p className="text-lg tracking-[0.14em] text-aura-gold">*****</p>
                <blockquote className="mt-6 font-display text-3xl font-semibold leading-tight text-aura-ink">
                  &quot;{item.text}&quot;
                </blockquote>
                <div className="mt-8 border-t border-aura-gold/18 pt-5">
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-sm text-aura-taupe">{item.service}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
      </main>
    </PageShell>
  );
}
