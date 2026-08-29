import { Star, Ticket } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';
import { formatEuro, type ZoneInfo } from '@/lib/pricing';
import { cn } from '@/lib/utils';

export function ZonePricing({ zone }: { zone: ZoneInfo }) {
  return (
    <div id={zone.id} className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-black uppercase tracking-tight text-white">{zone.name}</h3>
          <p className="text-sm text-white/55">{zone.tagline}</p>
        </div>
        {zone.disclaimer && <p className="text-xs italic text-white/40">{zone.disclaimer}</p>}
      </div>

      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cube-blueLight">Tarifas por tiempo</p>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {zone.rates.map((rate) => (
          <GlowCard key={rate.label} featured={rate.featured} className="relative">
            {rate.featured && (
              <span className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-cube-purple px-3 py-1 text-[10px] font-black uppercase text-white shadow-neon-purple">
                <Star size={10} /> Más popular
              </span>
            )}
            <p className="text-sm font-bold text-white/80">{rate.label}</p>
            <p className="mt-3 font-display text-3xl font-black text-cube-blueLight">{formatEuro(rate.price)}</p>
            {rate.note && <p className="mt-2 text-xs text-white/50">{rate.note}</p>}
          </GlowCard>
        ))}
      </div>

      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cube-purple">Bonos disponibles</p>
      <div className={cn('grid gap-4', zone.bonuses.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2')}>
        {zone.bonuses.map((bonus) => (
          <GlowCard key={bonus.label} className="text-center">
            <Ticket className="mx-auto mb-2 text-cube-purple" size={20} />
            <p className="text-sm font-bold text-white/80">{bonus.label}</p>
            <p className="text-xs text-white/50">{bonus.duration}</p>
            <p className="mt-2 font-display text-2xl font-black text-white">
              Por solo <span className="text-cube-purple">{formatEuro(bonus.price)}</span>
            </p>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
