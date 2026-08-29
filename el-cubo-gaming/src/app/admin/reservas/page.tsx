'use client';

import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { ZONE_LABELS } from '@/lib/booking';
import { centsToEuro } from '@/lib/pricing';
import { formatDate, formatTime } from '@/lib/utils';
import type { Reservation, ReservationStatus } from '@/types/database';

type Row = Reservation & { user: { nickname: string; full_name: string } | null; station: { label: string } | null };

const STATUS_OPTIONS: ReservationStatus[] = ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'];

export default function AdminReservasPage() {
  const supabase = useMemo(() => createClient(), []);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    supabase
      .from('reservations')
      .select('*, user:profiles(nickname, full_name), station:stations(label)')
      .order('starts_at', { ascending: false })
      .limit(100)
      .then(({ data }) => {
        setRows((data as unknown as Row[]) ?? []);
        setLoading(false);
      });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  const updateStatus = async (id: string, status: ReservationStatus) => {
    const { error } = await supabase.from('reservations').update({ status }).eq('id', id);
    if (error) {
      toast.error('No se pudo actualizar la reserva.');
      return;
    }
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="cube-panel overflow-x-auto p-4">
      <h2 className="mb-4 px-2 font-display text-sm font-bold uppercase tracking-wide text-white">Todas las reservas</h2>
      {loading ? (
        <p className="px-2 text-sm text-white/40">Cargando...</p>
      ) : (
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-cube-border text-xs uppercase tracking-wide text-white/40">
              <th className="p-2">Cliente</th>
              <th className="p-2">Zona / Puesto</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-cube-border/60">
                <td className="p-2">
                  <p className="font-semibold text-white/85">{r.user?.nickname ?? '—'}</p>
                  <p className="text-xs text-white/40">{r.user?.full_name}</p>
                </td>
                <td className="p-2 text-white/70">
                  {ZONE_LABELS[r.zone]} · {r.station?.label ?? '—'}
                </td>
                <td className="p-2 text-white/70">
                  {formatDate(r.starts_at)} {formatTime(r.starts_at)}
                </td>
                <td className="p-2 text-white/70">{centsToEuro(r.price_cents)}</td>
                <td className="p-2">
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value as ReservationStatus)}
                    className="input-cube !w-auto !py-1.5 text-xs"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
