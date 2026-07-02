import Image from 'next/image';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import { fadeIn, fadeUp, motion, stagger, viewportOnce } from '../components/Motion';
import { galleryCategories } from '../data';

export const metadata = {
  title: 'Galeria | Studio Aura',
  description: 'Galeria visual de Studio Aura con trabajos de color, corte, peinados, tratamientos y salon.'
};

export default function GalleryPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Galeria"
          title="Una galeria pensada para inspirar, no para rellenar espacio."
          text="Imagenes amplias, tonos suaves y referencias visuales para entender la direccion estetica de Studio Aura antes de reservar."
        />
        <section className="px-5 pb-10 md:px-8 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <nav className="gallery-tabs" aria-label="Categorias de galeria">
              {galleryCategories.map((category) => (
                <a key={category.id} href={`#${category.id}`} className="gallery-tab">
                  {category.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <div className="space-y-20 px-5 pb-20 md:px-8 md:pb-28">
          {galleryCategories.map((category, categoryIndex) => (
            <motion.section
              key={category.id}
              id={category.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="gallery-category-section mx-auto max-w-7xl"
            >
              <div className="mb-8 grid gap-5 md:grid-cols-[0.72fr_1fr] md:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-aura-gold">Categoria 0{categoryIndex + 1}</p>
                  <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-aura-ink md:text-7xl">
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-2xl text-lg leading-8 text-aura-taupe md:justify-self-end">{category.text}</p>
              </div>

              <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="category-image-grid">
                {category.images.map((item, index) => (
                  <motion.figure
                    key={item.src}
                    variants={fadeIn}
                    className={`category-image-card group ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1200}
                      height={1400}
                      className="h-full min-h-[18rem] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </motion.figure>
                ))}
              </motion.div>
            </motion.section>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
