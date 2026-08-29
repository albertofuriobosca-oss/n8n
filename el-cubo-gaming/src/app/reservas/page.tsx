import type { Metadata } from 'next';
import { ReservasClient } from './reservas-client';

export const metadata: Metadata = {
  title: 'Reservas',
  description: 'Reserva tu PC gaming, PS5 o simulador de carreras en El Cubo Gaming, Alzira. Disponibilidad en tiempo real.',
};

export default function ReservasPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-3 inline-block rounded-full border border-cube-blue/40 bg-cube-blue/10 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-cube-blueLight">
          Reservas online
        </span>
        <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Reserva tu puesto en segundos
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Disponibilidad en tiempo real. Elige zona, fecha, hora y duración — nosotros nos encargamos del resto.
        </p>
      </div>
      <ReservasClient />
    </div>
  );
}
