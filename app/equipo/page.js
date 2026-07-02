import Image from 'next/image';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import { fadeUp, motion, stagger } from '../components/Motion';
import { stylists } from '../data';

export const metadata = {
  title: 'Equipo | Studio Aura',
  description: 'Conoce al equipo de estilistas de Studio Aura en Boadilla del Monte.'
};

export default function TeamPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Equipo"
          title="Estilistas que escuchan primero y crean despues."
          text="Tres perfiles complementarios para cubrir color, corte, eventos y estilismo masculino con una misma forma de trabajar: tecnica, calma y criterio."
        />
        <section className="px-5 pb-20 md:px-8 md:pb-28">
          <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto grid max-w-7xl gap-7 md:grid-cols-3">
            {stylists.map((person, index) => (
              <motion.article key={person.name} variants={fadeUp} whileHover={{ y: -8 }} className={`overflow-hidden rounded-[1.6rem] bg-aura-ivory shadow-soft ${index === 1 ? 'md:mt-12' : ''}`}>
                <div className="h-[30rem] overflow-hidden">
                  <Image src={person.image} alt={`${person.name}, ${person.role}`} width={900} height={1100} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                </div>
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.26em] text-aura-gold">{person.role}</p>
                  <h2 className="mt-4 font-display text-4xl font-semibold">{person.name}</h2>
                  <p className="mt-4 leading-7 text-aura-taupe">{person.bio}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
      </main>
    </PageShell>
  );
}
