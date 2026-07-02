import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import { fadeUp, motion, stagger, viewportOnce } from '../components/Motion';
import { services, site } from '../data';

export const metadata = {
  title: 'Contacto y reservas | Studio Aura',
  description: 'Reserva cita en Studio Aura. Formulario, telefono, email, horarios y direccion en Boadilla del Monte.'
};

export default function ContactPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Contacto / Reservas"
          title="Cuentalanos que necesitas y te orientamos antes de cerrar la cita."
          text="Puedes escribirnos por el formulario, llamarnos o abrir WhatsApp. Contestamos con disponibilidad y recomendacion de servicio."
        />
        <section className="px-5 pb-20 md:px-8 md:pb-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <motion.form variants={fadeUp} initial="hidden" animate="show" className="rounded-[1.6rem] border border-aura-gold/15 bg-white/66 p-5 shadow-soft backdrop-blur md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Nombre" placeholder="Tu nombre" />
                <Field label="Telefono" placeholder="+34 600 000 000" />
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <Field label="Email" placeholder="tu@email.com" type="email" />
                <label className="grid gap-2 text-sm font-bold text-aura-ink">
                  Servicio
                  <select className="rounded-2xl border border-aura-gold/18 bg-aura-ivory px-5 py-4 font-medium text-aura-taupe outline-none transition focus:border-aura-gold">
                    <option>Selecciona un servicio</option>
                    {services.map((service) => (
                      <option key={service.title}>{service.title}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-bold text-aura-ink">
                Mensaje
                <textarea rows="7" placeholder="Cuentanos tu idea, largo actual, historial de color o fecha deseada." className="resize-none rounded-[1.4rem] border border-aura-gold/18 bg-aura-ivory px-5 py-4 font-medium text-aura-taupe outline-none transition placeholder:text-aura-taupe/58 focus:border-aura-gold" />
              </label>
              <button type="button" className="mt-6 w-full rounded-full bg-aura-ink px-8 py-4 font-bold text-aura-ivory transition hover:-translate-y-1 hover:bg-aura-gold hover:text-aura-ink">
                Enviar solicitud
              </button>
            </motion.form>

            <motion.aside variants={stagger} initial="hidden" animate="show" className="grid gap-5">
              {[
                ['Telefono', site.phone],
                ['Email', site.email],
                ['Direccion', site.address],
                ['Horarios', `${site.hours[0]} / ${site.hours[1]}`]
              ].map(([label, value]) => (
                <motion.div key={label} variants={fadeUp} className="rounded-[1.4rem] border border-aura-gold/15 bg-white/62 p-6 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-aura-gold">{label}</p>
                  <p className="mt-3 text-lg font-semibold leading-7">{value}</p>
                </motion.div>
              ))}
              <motion.a variants={fadeUp} href={site.whatsapp} className="rounded-full bg-aura-gold px-7 py-4 text-center font-bold text-aura-ink shadow-soft transition hover:-translate-y-1 hover:bg-aura-ink hover:text-aura-ivory">
                Reservar por WhatsApp
              </motion.a>
            </motion.aside>
          </div>
        </section>
        <LocationBlock />
      </main>
    </PageShell>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-aura-ink">
      {label}
      <input
        {...props}
        className="rounded-2xl border border-aura-gold/18 bg-aura-ivory px-5 py-4 font-medium text-aura-taupe outline-none transition placeholder:text-aura-taupe/58 focus:border-aura-gold"
      />
    </label>
  );
}

function LocationBlock() {
  return (
    <section className="px-5 pb-16 md:px-8 md:pb-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-aura-ink text-aura-ivory shadow-aura md:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="p-8 md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Ubicacion</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight">Studio Aura en Boadilla del Monte</h2>
          <p className="mt-6 leading-8 text-aura-ivory/68">
            Bloque visual preparado para sustituirse por un mapa embebido cuando el cliente confirme la direccion exacta y el enlace de Google Maps.
          </p>
        </div>
        <div className="map-panel min-h-[22rem]">
          <span className="map-pin">Studio Aura</span>
        </div>
      </motion.div>
    </section>
  );
}
