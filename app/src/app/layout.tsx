import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { NavProvider } from '@/components/layout/NavProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    template: '%s | FutRadar',
    default: 'FutRadar - Fútbol Argentino en Vivo',
  },
  description:
    'Resultados, tablas de posiciones, fixtures y estadísticas del fútbol argentino. Liga Profesional, Primera Nacional, Copa Argentina y más.',
  metadataBase: new URL('https://futradar.com.ar'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <NavProvider>
          <Header />
          {children}
          <MobileNav />
          <Footer />
        </NavProvider>
      </body>
    </html>
  );
}
