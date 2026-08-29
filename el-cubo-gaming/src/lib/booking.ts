import type { ZoneType } from '@/types/database';

export interface DurationOption {
  minutes: number;
  label: string;
  price: number;
}

/** Fallback local si la tabla `pricing_plans` de Supabase no está disponible aún. */
export const BOOKING_DURATIONS: Record<ZoneType, DurationOption[]> = {
  pro: [
    { minutes: 60, label: '1 hora', price: 4 },
    { minutes: 120, label: '2 horas', price: 7 },
    { minutes: 180, label: '3 horas', price: 9 },
    { minutes: 420, label: '7 horas', price: 13 },
  ],
  ps5: [
    { minutes: 60, label: '1 hora', price: 5 },
    { minutes: 180, label: '3 horas', price: 10 },
    { minutes: 300, label: '5 horas', price: 12 },
    { minutes: 600, label: '10 horas', price: 15 },
  ],
  racing: [
    { minutes: 15, label: '15 minutos', price: 3 },
    { minutes: 30, label: '30 minutos', price: 5 },
    { minutes: 60, label: '1 hora', price: 8 },
    { minutes: 180, label: '3 horas', price: 20 },
  ],
};

export const ZONE_LABELS: Record<ZoneType, string> = {
  pro: 'Zona PRO',
  ps5: 'Zona PS5',
  racing: 'Zona Racing',
};

export function generateNextDays(count = 14): Date[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return d;
  });
}

/** Franjas horarias cada 30 min. El horario real depende del día (ver sección Horario en el footer). */
export function generateTimeSlots(startHour = 11, endHour = 23.5): string[] {
  const slots: string[] = [];
  for (let h = startHour; h <= endHour; h += 0.5) {
    const hours = Math.floor(h);
    const minutes = h % 1 === 0 ? '00' : '30';
    slots.push(`${String(hours).padStart(2, '0')}:${minutes}`);
  }
  return slots;
}

export function combineDateAndTime(date: Date, time: string): Date {
  const [hours, minutes] = time.split(':').map(Number);
  const combined = new Date(date);
  combined.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  return combined;
}

/**
 * Primer hueco reservable a partir de ahora: si queda algún slot libre hoy lo
 * usa, si no salta al primer slot del día siguiente. Evita que el formulario
 * arranque con una combinación fecha/hora ya pasada.
 */
export function getNextAvailableSlot(days: Date[], slots: string[]): { dayIndex: number; time: string } {
  const now = new Date();
  for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
    const day = days[dayIndex]!;
    for (const time of slots) {
      if (combineDateAndTime(day, time).getTime() > now.getTime()) {
        return { dayIndex, time };
      }
    }
  }
  return { dayIndex: 0, time: slots[0] ?? '11:00' };
}
