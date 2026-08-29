import type { Metadata } from 'next';
import Link from 'next/link';
import { Wifi, Monitor, Armchair, Headphones, Gamepad2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowCard } from '@/components/ui/GlowCard';
import { ZonePricing } from '@/components/pricing/ZonePricing';
import { ZONES, RACING_GAMES } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Precios',
  description:
    'Tarifas de El Cubo Gaming en Alzira: Zona PRO, Zona PS5 y Zona Racing. Reserva PC gaming en Valencia por horas o con bonos.',
};

const zoneNav = ZONES.map((z) => ({ id: z.id, name: z.name }));

export default function PreciosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Tarifas"
        title="Elige tu zona y tu tiempo de juego"
        description="Todas nuestras tarifas incluyen equipos de alta gama, internet de fibra y ambiente RGB premium."
      />

      <div className="mb-14 flex flex-wrap justify-center gap-3">
        {zoneNav.map((z) => (
          <a key={z.id} href={`#${z.id}`} className="btn-ghost !px-5 !py-2 text-xs">
            {z.name}
          </a>
        ))}
      </div>

      <div className="space-y-20">
        {ZONES.map((zone) => (
          <ZonePricing key={zone.id} zone={zone} />
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading eyebrow="Zona Racing" title="Juegos disponibles en el simulador" align="left" />
        <div className="grid gap-6 lg:grid-cols-3">
          {RACING_GAMES.map((game) => (
            <GlowCard key={game.title}>
              <span className="text-xs font-bold uppercase tracking-widest text-cube-blueLight">{game.tag}</span>
              <h3 className="mt-2 font-display text-lg font-black text-white">{game.title}</h3>
              <p className="mt-2 text-sm text-white/55">{game.description}</p>
            </GlowCard>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Wifi, label: 'Internet de alta velocidad' },
          { icon: Monitor, label: 'Equipos de alto rendimiento' },
          { icon: Armchair, label: 'Comodidad premium' },
          { icon: Headphones, label: 'Experiencia inmersiva' },
        ].map((f) => (
          <div key={f.label} className="cube-panel flex items-center gap-3 p-4">
            <f.icon size={20} className="shrink-0 text-cube-blueLight" />
            <span className="text-sm font-semibold text-white/80">{f.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link href="/reservas" className="btn-neon-solid inline-flex">
          <Gamepad2 size={18} /> Reservar mi puesto
        </Link>
      </div>
    </div>
  );
}
