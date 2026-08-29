'use client';

import { useCallback, useEffect, useState } from 'react';
import { CalendarX2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import { ZONE_LABELS } from '@/lib/booking';
import { centsToEuro } from '@/lib/pricing';
import { formatDate, formatTime, minutesToLabel } from '@/lib/utils';
import type { Reservation } from '@/types/database';

type ReservationWithStation = Reservation & { station: { label: string } | null };

export function MyReservations({ refreshKey }: { refreshKey?: number }) {
  const supabase = createClient();
  const { user } = useAuth();
  const [reservations, setReservations] = useState<ReservationWithStation[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    supabase
      .from('reservations')
      .select('*, station:stations(label)')
      .eq('user_id', user.id)
      .in('status', ['pending', 'confirmed'])
      .order('starts_at', { ascending: true })
      .then(({ data }) => {
        setReservations((data as unknown as ReservationWithStation[]) ?? []);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const handleCancel = async (id: string) => {
    const { error } = await supabase.from('reservations').update({ status: 'cancelled' }).eq('id', id);
    if (error) {
      toast.error('No se pudo cancelar la reserva.');
      return;
    }
    toast.success('Reserva cancelada.');
    load();
  };

  if (!user) return null;

  return (
    <div className="cube-panel p-6 sm:p-8">
      <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-wide text-white">Mis próximas reservas</h3>
      {loading ? (
        <p className="text-sm text-white/40">Cargando...</p>
      ) : reservations.length === 0 ? (
        <p className="text-sm text-white/50">Todavía no tienes reservas activas. ¡Reserva tu puesto arriba!</p>
      ) : (
        <ul className="space-y-3">
          {reservations.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cube-border bg-cube-panel2 p-4">
              <div>
                <p className="text-sm font-bold text-white">
                  {ZONE_LABELS[r.zone]} · {r.station?.label ?? 'Puesto'}
                </p>
                <p className="text-xs text-white/50">
                  {formatDate(r.starts_at)} · {formatTime(r.starts_at)} · {minutesToLabel(r.duration_minutes)} ·{' '}
                  {centsToEuro(r.price_cents)}
                </p>
              </div>
              <button
                onClick={() => handleCancel(r.id)}
                className="flex items-center gap-1.5 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-500/10"
              >
                <CalendarX2 size={14} /> Cancelar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
