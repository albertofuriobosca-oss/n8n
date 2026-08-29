import type { Metadata } from 'next';
import { Inter, Orbitron } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LanguageProvider } from '@/lib/i18n/LanguageProvider';
import { AuthProvider } from '@/lib/auth/AuthProvider';
import { CartProvider } from '@/lib/cart/CartProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', display: 'swap' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://elcubogaming.es';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'El Cubo Gaming — Centro Gaming y eSports en Alzira',
    template: '%s · El Cubo Gaming',
  },
  description:
    'El mejor centro gaming de Alzira. Reserva PCs gaming de alto rendimiento, PS5 y simuladores de carreras. Torneos, recompensas y comunidad eSports en Valencia.',
  keywords: [
    'gaming center Alzira',
    'centro gaming Valencia',
    'eSports Alzira',
    'gaming cafe Alzira',
    'reservar PC gaming Valencia',
    'El Cubo Gaming',
  ],
  openGraph: {
    title: 'El Cubo Gaming — Centro Gaming y eSports en Alzira',
    description: 'Reserva tu puesto gaming, PS5 o simulador de carreras. Torneos y recompensas cada semana.',
    url: SITE_URL,
    siteName: 'El Cubo Gaming',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El Cubo Gaming — Centro Gaming y eSports en Alzira',
    description: 'Reserva tu puesto gaming, PS5 o simulador de carreras en Alzira.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <Toaster
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: '#0b0b14',
                    color: '#fff',
                    border: '1px solid #20203a',
                  },
                }}
              />
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
