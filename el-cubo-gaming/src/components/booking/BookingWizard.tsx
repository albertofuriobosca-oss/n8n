'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Clock, Gamepad2, Joystick, CarFront } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import {
  BOOKING_DURATIONS,
  ZONE_LABELS,
  generateNextDays,
  generateTimeSlots,
  combineDateAndTime,
  getNextAvailableSlot,
} from '@/lib/booking';
import { formatEuro } from '@/lib/pricing';
import { formatDate } from '@/lib/utils';
import { SeatGrid } from './SeatGrid';
import type { Station, ZoneType } from '@/types/database';
import { cn } from '@/lib/utils';

const ZONE_ICONS: Record<ZoneType, typeof Gamepad2> = { pro: Gamepad2, ps5: Joystick, racing: CarFront };
const DAYS = generateNextDays(14);
const SLOTS = generateTimeSlots();
const NEXT_SLOT = getNextAvailableSlot(DAYS, SLOTS);

export function BookingWizard({ onBooked }: { onBooked?: () => void }) {
  const supabase = createClient();
  const router = useRouter();
  const { user } = useAuth();

  const [zone, setZone] = useState<ZoneType>('pro');
  const [dayIndex, setDayIndex] = useState(NEXT_SLOT.dayIndex);
  const [time, setTime] = useState(NEXT_SLOT.time);
  const [durationMinutes, setDurationMinutes] = useState(BOOKING_DURATIONS.pro[0]!.minutes);
  const [stations, setStations] = useState<Station[]>([]);
  const [occupied, setOccupied] = useState<{ station_id: string; starts_at: string; ends_at: string }[]>([]);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const durations = BOOKING_DURATIONS[zone];
  const selectedDate = DAYS[dayIndex]!;
  const startsAt = useMemo(() => combineDateAndTime(selectedDate, time), [selectedDate, time]);
  const endsAt = useMemo(() => new Date(startsAt.getTime() + durationMinutes * 60_000), [startsAt, durationMinutes]);
  const price = durations.find((d) => d.minutes === durationMinutes)?.price ?? durations[0]!.price;

  // Cargar puestos de la zona
  useEffect(() => {
    setSelectedStationId(null);
    setDurationMinutes(BOOKING_DURATIONS[zone][0]!.minutes);
    supabase
      .from('stations')
      .select('*')
      .eq('zone', zone)
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => setStations((data as Station[] | null) ?? []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zone]);

  // Cargar reservas del día para calcular disponibilidad en tiempo real
  useEffect(() => {
    let active = true;
    const dayStart = new Date(selectedDate);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(selectedDate);
    dayEnd.setHours(23, 59, 59, 999);

    const load = () => {
      setLoading(true);
      supabase
        .from('reservations')
        .select('station_id, starts_at, ends_at')
        .eq('zone', zone)
        .in('status', ['pending', 'confirmed'])
        .gte('starts_at', dayStart.toISOString())
        .lte('starts_at', dayEnd.toISOString())
        .then(({ data }) => {
          if (active) setOccupied(data ?? []);
          setLoading(false);
        });
    };

    load();

    const channel = supabase
      .channel(`reservations-${zone}-${dayStart.toDateString()}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, load)
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zone, dayIndex]);

  const occupiedStationIds = useMemo(() => {
    const set = new Set<string>();
    for (const r of occupied) {
      const rStart = new Date(r.starts_at).getTime();
      const rEnd = new Date(r.ends_at).getTime();
      if (startsAt.getTime() < rEnd && endsAt.getTime() > rStart) set.add(r.station_id);
    }
    return set;
  }, [occupied, startsAt, endsAt]);

  const handleSubmit = async () => {
    if (!user) {
      toast.error('Inicia sesión para reservar tu puesto.');
      router.push('/login?redirect=/reservas');
      return;
    }
    if (!selectedStationId) {
      toast.error('Selecciona un puesto disponible.');
      return;
    }
    if (startsAt.getTime() < Date.now()) {
      toast.error('Elige una fecha y hora futuras.');
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('reservations').insert({
      user_id: user.id,
      station_id: selectedStationId,
      zone,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      duration_minutes: durationMinutes,
      price_cents: Math.round(price * 100),
      status: 'confirmed',
    });
    setSubmitting(false);

    if (error) {
      toast.error('Ese puesto ya no está disponible. Prueba con otro horario.');
      return;
    }

    toast.success('¡Reserva confirmada! Nos vemos en El Cubo 🎮');
    setSelectedStationId(null);
    onBooked?.();
  };

  return (
    <div className="cube-panel p-6 sm:p-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cube-blueLight">1. Elige tu zona</p>
      <div className="mb-8 grid grid-cols-3 gap-3">
        {(Object.keys(ZONE_LABELS) as ZoneType[]).map((z) => {
          const Icon = ZONE_ICONS[z];
          return (
            <button
              key={z}
              onClick={() => setZone(z)}
              className={cn(
                'flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-bold uppercase transition-all',
                zone === z
                  ? 'border-cube-blue bg-cube-blue/15 text-cube-blueLight shadow-neon'
                  : 'border-cube-border bg-cube-panel2 text-white/60 hover:border-cube-blue/40',
              )}
            >
              <Icon size={22} />
              {ZONE_LABELS[z]}
            </button>
          );
        })}
      </div>

      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cube-blueLight">
        <CalendarDays size={14} /> 2. Elige fecha y hora
      </p>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {DAYS.map((d, i) => (
          <button
            key={d.toISOString()}
            onClick={() => setDayIndex(i)}
            className={cn(
              'shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold capitalize transition-colors',
              dayIndex === i
                ? 'border-cube-blue bg-cube-blue/15 text-cube-blueLight'
                : 'border-cube-border bg-cube-panel2 text-white/60 hover:border-cube-blue/40',
            )}
          >
            {formatDate(d)}
          </button>
        ))}
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {SLOTS.map((slot) => (
          <button
            key={slot}
            onClick={() => setTime(slot)}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
              time === slot
                ? 'border-cube-blue bg-cube-blue/15 text-cube-blueLight'
                : 'border-cube-border bg-cube-panel2 text-white/60 hover:border-cube-blue/40',
            )}
          >
            {slot}
          </button>
        ))}
      </div>

      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cube-blueLight">
        <Clock size={14} /> 3. Duración
      </p>
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {durations.map((d) => (
          <button
            key={d.minutes}
            onClick={() => setDurationMinutes(d.minutes)}
            className={cn(
              'rounded-xl border p-3 text-center transition-all',
              durationMinutes === d.minutes
                ? 'border-cube-blue bg-cube-blue/15 shadow-neon'
                : 'border-cube-border bg-cube-panel2 hover:border-cube-blue/40',
            )}
          >
            <p className="text-xs font-bold uppercase text-white/70">{d.label}</p>
            <p className="mt-1 font-display text-lg font-black text-cube-blueLight">{formatEuro(d.price)}</p>
          </button>
        ))}
      </div>

      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cube-blueLight">4. Elige tu puesto</p>
      {loading ? (
        <p className="text-sm text-white/40">Comprobando disponibilidad...</p>
      ) : (
        <SeatGrid stations={stations} occupiedIds={occupiedStationIds} selectedId={selectedStationId} onSelect={setSelectedStationId} />
      )}

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-cube-border pt-6 sm:flex-row">
        <div className="text-sm text-white/60">
          <span className="font-semibold text-white">{ZONE_LABELS[zone]}</span> · {formatDate(selectedDate)} · {time} ·{' '}
          {durations.find((d) => d.minutes === durationMinutes)?.label}
        </div>
        <button onClick={handleSubmit} disabled={submitting} className="btn-neon-solid w-full sm:w-auto disabled:opacity-50">
          {submitting ? 'Confirmando...' : `Confirmar reserva · ${formatEuro(price)}`}
        </button>
      </div>
    </div>
  );
}
