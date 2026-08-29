import { Wifi, Monitor, Armchair, Headphones } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowCard } from '@/components/ui/GlowCard';

const features = [
  { icon: Wifi, title: 'Internet de alta velocidad', desc: 'Fibra simétrica y ping mínimo para competir sin lag.' },
  { icon: Monitor, title: 'Equipos de alto rendimiento', desc: 'PCs gaming, PS5 y simuladores de última generación.' },
  { icon: Armchair, title: 'Comodidad premium', desc: 'Sillas gaming ergonómicas pensadas para sesiones largas.' },
  { icon: Headphones, title: 'Experiencia inmersiva', desc: 'Sonido envolvente y ambiente RGB en cada zona.' },
];

export function FeaturesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Por qué El Cubo" title="Todo lo que necesita un gamer" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <GlowCard key={f.title} className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cube-blue/40 bg-cube-blue/10 text-cube-blueLight">
              <f.icon size={22} />
            </div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-white/55">{f.desc}</p>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
