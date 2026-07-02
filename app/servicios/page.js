import Link from 'next/link';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import { fadeUp, motion, stagger, viewportOnce } from '../components/Motion';
import { services } from '../data';

export const metadata = {
  title: 'Servicios | Studio Aura',
  description: 'Servicios de peluqueria en Studio Aura: corte mujer, corte hombre, coloracion, balayage, tratamientos capilares y peinados para eventos.'
};

export default function ServicesPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Servicios"
          title="Servicios claros, precios orientativos y asesoramiento antes de empezar."
          text="Cada trabajo parte de un diagnostico breve para ajustar tecnica, tiempo y mantenimiento. Asi el resultado encaja con tu estilo, no solo con una foto de referencia."
          ctaLabel="Reservar valoracion"
          ctaHref="/contacto"
        />
        <section className="px-5 pb-20 md:px-8 md:pb-28">
          <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article key={service.title} variants={fadeUp} whileHover={{ y: -8 }} className={`service-card min-h-[24rem] ${index % 2 ? 'lg:mt-10' : ''}`}>
                <div className="flex items-start justify-between gap-5">
                  <p className="text-xs font-bold uppercase tracking-[0.26em] text-aura-gold">{service.tag}</p>
                  <span className="font-display text-5xl text-aura-blush">0{index + 1}</span>
                </div>
                <h2 className="mt-8 font-display text-4xl font-semibold">{service.title}</h2>
                <p className="mt-5 leading-7 text-aura-taupe">{service.text}</p>
                <div className="mt-8 flex items-center justify-between border-t border-aura-gold/18 pt-6">
                  <p className="font-bold text-aura-ink">{service.price}</p>
                  <Link href="/contacto" className="text-sm font-bold text-aura-gold transition hover:text-aura-ink">
                    Consultar
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
        <section className="bg-aura-ink px-5 py-16 text-aura-ivory md:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Nota realista</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">El precio final depende de largo, densidad y tecnica.</h2>
            </div>
            <Link href="/contacto" className="rounded-full bg-aura-gold px-7 py-4 text-center font-bold text-aura-ink transition hover:-translate-y-1 hover:bg-aura-ivory">
              Pedir cita
            </Link>
          </motion.div>
        </section>
      </main>
    </PageShell>
  );
}
