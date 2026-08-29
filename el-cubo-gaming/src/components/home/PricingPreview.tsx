import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowCard } from '@/components/ui/GlowCard';
import { HOME_PRICING_HIGHLIGHTS, formatEuro } from '@/lib/pricing';

export function PricingPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Tarifas" title="Precios pensados para jugar más" description="Desde una hora suelta hasta un bono mensual con horas ilimitadas." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HOME_PRICING_HIGHLIGHTS.map((p, i) => (
          <GlowCard key={p.label} featured={i === 3} className="flex flex-col items-center text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">{p.label}</p>
            <p className="mt-3 font-display text-4xl font-black text-white">{formatEuro(p.price)}</p>
            <p className="mt-2 text-sm text-white/55">{p.description}</p>
          </GlowCard>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/precios" className="btn-neon inline-flex">
          Ver todas las tarifas <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
