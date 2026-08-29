'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trophy, Users, Award } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import { GlowCard } from '@/components/ui/GlowCard';
import { CountdownTimer } from './CountdownTimer';
import { centsToEuro } from '@/lib/pricing';
import type { Tournament } from '@/types/database';

const GAME_COLORS: Record<string, string> = {
  valorant: 'text-red-400 border-red-400/40 bg-red-400/10',
  fortnite: 'text-purple-300 border-purple-300/40 bg-purple-300/10',
  lol: 'text-amber-300 border-amber-300/40 bg-amber-300/10',
  eafc: 'text-emerald-300 border-emerald-300/40 bg-emerald-300/10',
  cod: 'text-orange-300 border-orange-300/40 bg-orange-300/10',
  cs2: 'text-sky-300 border-sky-300/40 bg-sky-300/10',
};

export function TournamentCard({ tournament }: { tournament: Tournament }) {
  const supabase = createClient();
  const router = useRouter();
  const { user } = useAuth();
  const [registering, setRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleRegister = async () => {
    if (!user) {
      toast.error('Inicia sesión para inscribirte.');
      router.push('/login?redirect=/torneos');
      return;
    }
    setRegistering(true);
    const { error } = await supabase.from('tournament_registrations').insert({ tournament_id: tournament.id, user_id: user.id });
    setRegistering(false);

    if (error) {
      toast.error(error.code === '23505' ? 'Ya estás inscrito en este torneo.' : 'No se pudo completar la inscripción.');
      return;
    }
    toast.success('¡Inscripción confirmada! Nos vemos en el torneo.');
    setRegistered(true);
  };

  const colorClass = GAME_COLORS[tournament.game] ?? 'text-cube-blueLight border-cube-blue/40 bg-cube-blue/10';

  return (
    <GlowCard>
      <span className={`inline-block rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${colorClass}`}>
        {tournament.game}
      </span>
      <h3 className="mt-3 font-display text-lg font-black text-white">{tournament.title}</h3>
      {tournament.description && <p className="mt-2 text-sm text-white/55">{tournament.description}</p>}

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/55">
        <span className="flex items-center gap-1.5">
          <Users size={13} /> Hasta {tournament.max_participants}
        </span>
        {tournament.prize_pool && (
          <span className="flex items-center gap-1.5">
            <Award size={13} /> {tournament.prize_pool}
          </span>
        )}
        {tournament.entry_fee_cents > 0 && <span>Inscripción: {centsToEuro(tournament.entry_fee_cents)}</span>}
      </div>

      <div className="mt-5">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/40">Comienza en</p>
        <CountdownTimer target={tournament.starts_at} />
      </div>

      <button
        onClick={handleRegister}
        disabled={registering || registered}
        className="btn-neon-solid mt-5 w-full disabled:opacity-50"
      >
        <Trophy size={16} />
        {registered ? 'Inscrito' : registering ? 'Inscribiendo...' : 'Inscribirme'}
      </button>
    </GlowCard>
  );
}
