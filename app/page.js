import Image from 'next/image';
import Link from 'next/link';
import PageShell from './components/PageShell';
import SectionIntro from './components/SectionIntro';
import { fadeIn, fadeUp, motion, stagger, viewportOnce } from './components/Motion';
import { advantages, gallery, services, site, stylists, testimonials } from './data';

export default function Home() {
  return (
    <PageShell>
      <main>
        <Hero />
        <Intro />
        <FeaturedServices />
        <Advantages />
        <GalleryPreview />
        <TeamPreview />
        <OpinionsPreview />
        <FinalCta />
      </main>
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-12 md:px-8 md:py-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_16%,rgba(216,168,162,0.34),transparent_26rem)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]">
        <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl">
          <motion.span variants={fadeUp} className="text-xs font-bold uppercase tracking-[0.3em] text-aura-gold">
            Peluqueria premium en Boadilla del Monte
          </motion.span>
          <motion.h1 variants={fadeUp} className="mt-6 font-display text-5xl font-semibold leading-[0.94] text-aura-ink md:text-7xl">
            Color, corte y cuidado con una calma muy Studio Aura.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-7 text-lg leading-8 text-aura-taupe md:text-xl">
            Un salon local con mirada editorial: diagnostico real, tecnicas actuales y acabados pensados para verse bien tambien fuera de la cita.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="/contacto" className="rounded-full bg-aura-ink px-8 py-4 text-center font-bold text-aura-ivory shadow-soft transition hover:-translate-y-1 hover:bg-aura-gold hover:text-aura-ink">
              Reservar cita
            </Link>
            <Link href="/galeria" className="rounded-full border border-aura-gold/35 bg-white/60 px-8 py-4 text-center font-bold text-aura-ink shadow-soft transition hover:-translate-y-1 hover:border-aura-ink">
              Ver galeria
            </Link>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeIn} initial="hidden" animate="show" className="hero-composition">
          <div className="hero-photo-main">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85"
              alt="Interior elegante de Studio Aura con zona de peluqueria"
              width={1200}
              height={1350}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hero-photo-secondary">
            <Image
              src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=85"
              alt="Peinado editorial con ondas suaves"
              width={700}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hero-note">
            <p className="font-display text-3xl font-semibold">Color profesional</p>
            <p className="mt-2 text-sm leading-6 text-aura-ivory/76">Diagnostico, tecnica y mantenimiento pensados para un resultado natural.</p>
          </div>
          <div className="hero-reservation-card">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-aura-gold">Reserva personalizada</p>
            <p className="mt-3 text-sm leading-6 text-aura-taupe">Te orientamos antes de elegir corte, color o tratamiento.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="px-5 py-10 md:px-8 md:py-16">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-7xl gap-8 border-y border-aura-gold/18 py-10 md:grid-cols-[0.8fr_1.2fr]"
      >
        <p className="font-display text-4xl font-semibold leading-tight text-aura-ink">Peluqueria de barrio, experiencia de atelier.</p>
        <p className="text-lg leading-8 text-aura-taupe">
          Studio Aura nace para clientas y clientes que quieren verse bien sin sentir que entran en una fabrica de servicios. Trabajamos con citas cuidadas, asesoramiento visual y una estetica serena donde cada detalle respira calidad.
        </p>
      </motion.div>
    </section>
  );
}

function FeaturedServices() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionIntro
            eyebrow="Servicios destacados"
            title="Tecnica visible, resultado llevable"
            text="Una seleccion de los trabajos mas solicitados para renovar forma, luz y salud capilar."
            align="left"
          />
          <Link href="/servicios" className="self-start rounded-full border border-aura-gold/35 px-6 py-3 font-bold text-aura-ink transition hover:-translate-y-1 hover:bg-aura-ink hover:text-aura-ivory md:self-end">
            Todos los servicios
          </Link>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="grid gap-5 md:grid-cols-3">
          {services.slice(0, 3).map((service, index) => (
            <motion.article key={service.title} variants={fadeUp} whileHover={{ y: -8 }} className={`service-card ${index === 1 ? 'md:mt-10' : ''}`}>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-aura-gold">{service.tag}</p>
              <h3 className="mt-5 font-display text-4xl font-semibold">{service.title}</h3>
              <p className="mt-4 leading-7 text-aura-taupe">{service.text}</p>
              <p className="mt-8 font-bold text-aura-ink">{service.price}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <section className="section-pad bg-aura-ink text-aura-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Ventajas</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">Una cita pensada para que el resultado dure.</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="grid gap-4 sm:grid-cols-2">
          {advantages.map((item, index) => (
            <motion.div key={item} variants={fadeUp} className="border-t border-white/12 py-6">
              <span className="font-display text-5xl text-aura-gold/70">0{index + 1}</span>
              <p className="mt-4 text-xl font-bold">{item}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionIntro
          eyebrow="Galeria"
          title="La imagen tiene mas espacio aqui"
          text="Cortes, color, salon y belleza con una direccion visual pensada para transmitir confianza antes de reservar."
        />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="editorial-grid">
          {gallery.slice(0, 5).map((item, index) => (
            <motion.div key={item.src} variants={fadeIn} className={`gallery-tile gallery-tile-${index}`}>
              <Image src={item.src} alt={item.alt} width={1000} height={1200} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
              <span>{item.type}</span>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <Link href="/galeria" className="rounded-full bg-aura-ink px-7 py-4 font-bold text-aura-ivory shadow-soft transition hover:-translate-y-1 hover:bg-aura-gold hover:text-aura-ink">
            Abrir galeria completa
          </Link>
        </div>
      </div>
    </section>
  );
}

function TeamPreview() {
  return (
    <section className="section-pad bg-white/42">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <SectionIntro
          eyebrow="Equipo"
          title="Tres perfiles, una misma forma de cuidar"
          text="Color, corte y styling se coordinan para que la experiencia sea coherente de principio a fin."
          align="left"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {stylists.map((person) => (
            <Link key={person.name} href="/equipo" className="group block overflow-hidden rounded-[1.4rem] bg-aura-ivory shadow-soft">
              <div className="h-72 overflow-hidden">
                <Image src={person.image} alt={`${person.name}, estilista de Studio Aura`} width={600} height={800} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="font-display text-2xl font-semibold">{person.name}</p>
                <p className="mt-1 text-sm text-aura-taupe">{person.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpinionsPreview() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Opiniones</span>
        <blockquote className="mt-6 font-display text-4xl font-semibold leading-tight text-aura-ink md:text-6xl">
          &quot;El color se ve caro, no plano. Revisaron la salud del cabello antes de decidir la tecnica.&quot;
        </blockquote>
        <p className="mt-6 text-aura-taupe">{testimonials[3].name}, {testimonials[3].service}</p>
        <Link href="/opiniones" className="mt-9 inline-flex rounded-full border border-aura-gold/35 px-7 py-4 font-bold text-aura-ink transition hover:-translate-y-1 hover:bg-aura-ink hover:text-aura-ivory">
          Leer opiniones
        </Link>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 py-10 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-aura-ink p-8 text-aura-ivory shadow-aura md:grid-cols-[1fr_0.7fr] md:p-14"
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Reservas</span>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-tight md:text-7xl">Tu proxima cita puede empezar con una idea muy sencilla.</h2>
        </div>
        <div className="self-end">
          <p className="text-aura-ivory/68">Cuentalanos que quieres cambiar, conservar o mejorar. Te orientamos antes de cerrar el servicio.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/contacto" className="rounded-full bg-aura-gold px-7 py-4 text-center font-bold text-aura-ink transition hover:-translate-y-1 hover:bg-aura-ivory">
              Reservar cita
            </Link>
            <a href={site.whatsapp} className="rounded-full border border-white/20 px-7 py-4 text-center font-bold transition hover:-translate-y-1 hover:bg-white/10">
              WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
