import Link from 'next/link';
import { Trophy, Sparkles, Users, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowCard } from '@/components/ui/GlowCard';

const GAMES = ['Valorant', 'Fortnite', 'League of Legends', 'EA Sports FC', 'Call of Duty', 'Counter Strike 2'];

export function TournamentsTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="cube-panel relative overflow-hidden border-cube-purple/40 p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cube-purple/25 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cube-purple/50 bg-cube-purple/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cube-purple">
              <Trophy size={14} /> Torneos & eSports
            </span>
            <h2 className="mt-5 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Compite. Gana. <span className="cube-glow-text">Conviértete en leyenda.</span>
            </h2>
            <p className="mt-4 text-white/60">
              Torneos semanales de los juegos más jugados, con rankings, premios e inscripción online.
            </p>
            <Link href="/torneos" className="btn-neon-solid mt-7 inline-flex">
              Ver próximos torneos <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {GAMES.map((g) => (
              <span key={g} className="rounded-lg border border-cube-border bg-cube-panel2 px-4 py-2 text-sm font-semibold text-white/75">
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RewardsTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Fidelización"
        title="Gana Cubitos, sube de nivel"
        description="Cada hora jugada suma XP y puntos. Canjéalos por horas gratis, sesiones de PS5, bebidas y mucho más."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <GlowCard>
          <Sparkles className="mb-4 text-cube-gold" size={26} />
          <h3 className="font-display text-sm font-bold uppercase text-white">Niveles Bronze a Elite</h3>
          <p className="mt-2 text-sm text-white/55">Cuanto más juegas, más beneficios y descuentos desbloqueas.</p>
        </GlowCard>
        <GlowCard>
          <Trophy className="mb-4 text-cube-purple" size={26} />
          <h3 className="font-display text-sm font-bold uppercase text-white">Retos semanales</h3>
          <p className="mt-2 text-sm text-white/55">Completa retos y sube en el ranking de clientes cada mes.</p>
        </GlowCard>
        <GlowCard>
          <Users className="mb-4 text-cube-blueLight" size={26} />
          <h3 className="font-display text-sm font-bold uppercase text-white">Cada 5 compras, 1 hora gratis</h3>
          <p className="mt-2 text-sm text-white/55">Fidelízate y juega gratis de forma automática.</p>
        </GlowCard>
      </div>
      <div className="mt-10 text-center">
        <Link href="/recompensas" className="btn-neon inline-flex">
          Descubre el programa de recompensas <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="cube-panel relative overflow-hidden border-cube-blue/50 p-10 text-center shadow-neon sm:p-16">
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
        <h2 className="relative font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          ¡Ven a vivir la mejor <span className="cube-glow-text">experiencia gaming</span>!
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/60">
          Reserva tu puesto en segundos y únete a la comunidad gaming más grande de Alzira.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/reservas" className="btn-neon-solid">
            Reservar ahora
          </Link>
          <Link href="/contacto" className="btn-ghost">
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
}
