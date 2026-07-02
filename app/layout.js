import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
  display: 'swap'
});

const body = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap'
});

export const metadata = {
  metadataBase: new URL('https://studio-aura-demo.vercel.app'),
  title: {
    default: 'Studio Aura | Peluqueria premium en Boadilla del Monte',
    template: '%s | Studio Aura'
  },
  description:
    'Peluqueria local premium en Boadilla del Monte especializada en corte, coloracion, mechas, balayage, tratamientos capilares y peinados.',
  keywords: [
    'peluqueria en Boadilla del Monte',
    'mechas y balayage',
    'corte y color',
    'reservar cita peluqueria',
    'peluqueria moderna'
  ],
  openGraph: {
    title: 'Studio Aura | Peluqueria premium en Boadilla del Monte',
    description:
      'Cortes, coloracion, mechas, tratamientos y peinados en un salon moderno disenado para cuidar tu imagen.',
    type: 'website',
    locale: 'es_ES'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
