import type { Metadata } from 'next';
import { MapPin, Clock, Instagram, Music2, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contacta con El Cubo Gaming, centro gaming en Calle Pare Castells N63, Alzira, Valencia.',
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Contacto" title="Hablemos" description="¿Dudas, reservas de grupo o colaboraciones? Escríbenos." />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="cube-panel p-6">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-cube-blueLight" />
              <div>
                <p className="font-semibold text-white">Calle Pare Castells, N63</p>
                <p className="text-sm text-white/55">Alzira, Valencia</p>
              </div>
            </div>
          </div>
          <div className="cube-panel p-6">
            <div className="flex items-start gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-cube-blueLight" />
              <div className="space-y-1 text-sm text-white/60">
                <p>Lunes a jueves: 16:00 — 00:00</p>
                <p>Viernes: 16:00 — 02:00</p>
                <p>Sábado: 11:00 — 02:00</p>
                <p>Domingo: 11:00 — 00:00</p>
              </div>
            </div>
          </div>
          <div className="cube-panel flex items-center justify-between p-6">
            <p className="text-sm font-semibold text-white/70">Síguenos en redes</p>
            <div className="flex gap-3">
              <a href="#" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <Music2 size={18} />
              </a>
              <a href="#" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          <div className="cube-panel h-56 overflow-hidden">
            <iframe
              title="Ubicación El Cubo Gaming"
              className="h-full w-full grayscale invert-[0.9]"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.451%2C39.148%2C-0.431%2C39.158&layer=mapnik"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
