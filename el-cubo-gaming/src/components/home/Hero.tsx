'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gamepad2, Zap, Trophy } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden">
      {/* Fondo gaming animado */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-fade" />
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 animate-pulse-glow rounded-full bg-cube-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 -z-10 h-96 w-96 animate-pulse-glow rounded-full bg-cube-purple/25 blur-3xl [animation-delay:1.2s]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 animate-pulse-glow rounded-full bg-cube-pink/20 blur-3xl [animation-delay:0.6s]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 pt-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pb-32 lg:pt-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-cube-blue/40 bg-cube-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cube-blueLight">
            <Zap size={14} /> Alzira · Valencia
          </span>

          <h1 className="mt-6 font-display text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t.hero.title.split(' de ')[0]}
            <br />
            <span className="cube-glow-text">de Alzira</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-white/65">{t.hero.subtitle}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/reservas" className="btn-neon-solid">
              <Gamepad2 size={18} /> {t.hero.ctaPrimary}
            </Link>
            <Link href="/precios" className="btn-ghost">
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { value: '11+', label: 'Puestos gaming' },
              { value: '3', label: 'Zonas: PRO, PS5, Racing' },
              { value: '6', label: 'Juegos de torneo' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-black text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-wide text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 animate-float">
            <div className="cube-panel absolute inset-6 grid place-items-center border-cube-blue/40 shadow-neon">
              <Gamepad2 size={96} className="text-cube-blueLight drop-shadow-[0_0_20px_rgba(59,130,255,0.7)]" />
            </div>
          </div>
          <div className="absolute -right-4 top-6 animate-float [animation-delay:1s]">
            <div className="cube-panel flex items-center gap-2 border-cube-purple/50 px-4 py-2 text-xs font-bold shadow-neon-purple">
              <Trophy size={14} className="text-cube-purple" /> Torneos semanales
            </div>
          </div>
          <div className="absolute -left-6 bottom-10 animate-float [animation-delay:2s]">
            <div className="cube-panel border-cube-pink/50 px-4 py-2 text-xs font-bold shadow-neon-pink">
              RGB · Comodidad Premium
            </div>
          </div>
        </motion.div>
      </div>

      <div className="border-y border-cube-border/70 bg-cube-panel/40 py-3">
        <div className="animate-marquee-track flex gap-16 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-white/40">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-16">
              <span>Zona PRO</span>
              <span>Zona PS5</span>
              <span>Zona Racing</span>
              <span>Torneos eSports</span>
              <span>Recompensas Cubitos</span>
              <span>Comunidad Discord</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
