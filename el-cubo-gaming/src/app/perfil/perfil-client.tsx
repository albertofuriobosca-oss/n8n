'use client';

import { useEffect, useState } from 'react';
import { Trophy, Clock, CalendarCheck, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import { QRCode } from '@/components/profile/QRCode';
import { LevelProgress } from '@/components/rewards/LevelProgress';
import { ZONE_LABELS } from '@/lib/booking';
import { centsToEuro } from '@/lib/pricing';
import { formatDate, formatTime, minutesToLabel } from '@/lib/utils';
import type { Reservation } from '@/types/database';

type ReservationWithStation = Reservation & { station: { label: string } | null };

export function PerfilClient() {
  const supabase = createClient();
  const { user, profile, refreshProfile } = useAuth();
  const [history, setHistory] = useState<ReservationWithStation[]>([]);
  const [rank, setRank] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [nickname, setNickname] = useState(profile?.nickname ?? '');

  useEffect(() => {
    if (!user) return;
    supabase
      .from('reservations')
      .select('*, station:stations(label)')
      .eq('user_id', user.id)
      .order('starts_at', { ascending: false })
      .limit(10)
      .then(({ data }) => setHistory((data as unknown as ReservationWithStation[]) ?? []));

    supabase
      .from('profiles')
      .select('id, points')
      .order('points', { ascending: false })
      .then(({ data }) => {
        if (!data) return;
        const idx = data.findIndex((p) => p.id === user.id);
        setRank(idx >= 0 ? idx + 1 : null);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => setNickname(profile?.nickname ?? ''), [profile?.nickname]);

  if (!user || !profile) {
    return <p className="text-center text-white/50">Cargando perfil...</p>;
  }

  const handleSaveNickname = async () => {
    const { error } = await supabase.from('profiles').update({ nickname }).eq('id', user.id);
    if (error) {
      toast.error('Ese nickname ya está en uso.');
      return;
    }
    toast.success('Nickname actualizado.');
    setEditing(false);
    refreshProfile();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-8 lg:col-span-2">
        <div className="cube-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">Bienvenido</p>
              {editing ? (
                <div className="mt-1 flex items-center gap-2">
                  <input value={nickname} onChange={(e) => setNickname(e.target.value)} className="input-cube !w-48" />
                  <button onClick={handleSaveNickname} className="btn-neon-solid !px-3 !py-1.5 text-xs">
                    Guardar
                  </button>
                </div>
              ) : (
                <h1 className="flex items-center gap-2 font-display text-2xl font-black text-white">
                  {profile.nickname}
                  <button onClick={() => setEditing(true)} className="text-white/30 hover:text-white">
                    <Pencil size={14} />
                  </button>
                </h1>
              )}
              <p className="text-sm text-white/50">{profile.full_name}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-display text-xl font-black text-white">{profile.hours_played.toFixed(0)}h</p>
                <p className="text-[10px] uppercase tracking-wide text-white/45">Jugadas</p>
              </div>
              <div>
                <p className="font-display text-xl font-black text-white">{profile.total_bookings}</p>
                <p className="text-[10px] uppercase tracking-wide text-white/45">Reservas</p>
              </div>
              <div>
                <p className="font-display text-xl font-black text-cube-gold">#{rank ?? '—'}</p>
                <p className="text-[10px] uppercase tracking-wide text-white/45">Ranking</p>
              </div>
            </div>
          </div>
        </div>

        <div className="cube-panel p-6 sm:p-8">
          <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-wide text-white">Historial de reservas</h3>
          {history.length === 0 ? (
            <p className="text-sm text-white/50">Aún no has jugado con nosotros. ¡Reserva tu primera sesión!</p>
          ) : (
            <ul className="space-y-3">
              {history.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cube-border bg-cube-panel2 p-4">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-cube-blue/10 p-2 text-cube-blueLight">
                      <CalendarCheck size={16} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {ZONE_LABELS[r.zone]} · {r.station?.label ?? 'Puesto'}
                      </p>
                      <p className="text-xs text-white/50">
                        {formatDate(r.starts_at)} · {formatTime(r.starts_at)} · {minutesToLabel(r.duration_minutes)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white/80">{centsToEuro(r.price_cents)}</p>
                    <p className="text-[10px] uppercase tracking-wide text-white/40">{r.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="space-y-8">
        <LevelProgress xp={profile.xp} points={profile.points} />

        <div className="cube-panel flex flex-col items-center p-6 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/50">Tu código de cliente</p>
          <QRCode value={profile.client_code} />
          <p className="mt-4 font-display text-lg font-black tracking-widest text-white">{profile.client_code}</p>
          <p className="mt-1 text-xs text-white/45">Muéstralo en recepción para hacer check-in</p>
        </div>

        <div className="cube-panel p-6">
          <div className="mb-2 flex items-center gap-2 text-cube-gold">
            <Trophy size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Próximo objetivo</span>
          </div>
          <p className="text-sm text-white/60">
            <Clock size={14} className="mr-1 inline" />
            Sigue jugando para desbloquear más recompensas y subir en el ranking mensual.
          </p>
        </div>
      </div>
    </div>
  );
}
