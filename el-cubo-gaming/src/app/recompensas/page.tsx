import type { Metadata } from 'next';
import { Gift, TicketPercent, CalendarHeart, Trophy } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowCard } from '@/components/ui/GlowCard';
import { RewardsCatalog } from '@/components/rewards/RewardsCatalog';
import { LEVELS } from '@/lib/rewards';

export const metadata: Metadata = {
  title: 'Recompensas',
  description: 'Programa de fidelización de El Cubo Gaming: gana Cubitos, sube de nivel y canjea horas gratis, sesiones de PS5 y más.',
};

const HOW_IT_WORKS = [
  { icon: TicketPercent, title: 'Juega y suma XP', desc: 'Cada hora reservada te da puntos y experiencia automáticamente.' },
  { icon: Gift, title: 'Cada 5 compras, 1 hora gratis', desc: 'La fidelidad se premia sola, sin que tengas que pedir nada.' },
  { icon: CalendarHeart, title: 'Bonus de cumpleaños', desc: 'Un regalo especial de Cubitos el día de tu cumpleaños.' },
  { icon: Trophy, title: 'Retos y ranking', desc: 'Completa retos semanales y compite por el top del mes.' },
];

export default function RecompensasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Fidelización"
        title="El programa de recompensas de El Cubo"
        description="Cuantas más horas juegas, más Cubitos ganas — y más grandes son tus recompensas."
      />

      <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS.map((item) => (
          <GlowCard key={item.title}>
            <item.icon className="mb-4 text-cube-blueLight" size={24} />
            <h3 className="font-display text-sm font-bold uppercase text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-white/55">{item.desc}</p>
          </GlowCard>
        ))}
      </div>

      <div className="mb-20">
        <SectionHeading eyebrow="Progresión" title="Niveles Bronze → Elite" align="left" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((level) => (
            <GlowCard key={level.id} className="text-center">
              <span
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 font-display text-lg font-black"
                style={{ borderColor: level.color, color: level.color }}
              >
                {level.name[0]}
              </span>
              <h3 className="font-display text-base font-black uppercase" style={{ color: level.color }}>
                {level.name}
              </h3>
              <p className="mt-1 text-xs text-white/50">Desde {level.minXp} XP</p>
              <p className="mt-3 text-sm text-white/60">{level.perk}</p>
            </GlowCard>
          ))}
        </div>
      </div>

      <div>
        <SectionHeading eyebrow="Catálogo" title="Canjea tus Cubitos" align="left" />
        <RewardsCatalog />
      </div>
    </div>
  );
}
