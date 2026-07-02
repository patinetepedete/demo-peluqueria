import Footer from './Footer';
import Navbar from './Navbar';
import { site } from '../data';

export default function PageShell({ children }) {
  return (
    <>
      <div className="noise" />
      <Navbar />
      {children}
      <Footer />
      <a
        href={site.whatsapp}
        className="fixed bottom-5 right-5 z-40 rounded-full bg-aura-ink px-5 py-4 text-sm font-bold text-aura-ivory shadow-aura transition hover:-translate-y-1 hover:bg-aura-gold hover:text-aura-ink"
        aria-label="Abrir WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}
