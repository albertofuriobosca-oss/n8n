import type { GamerLevel } from '@/types/database';

export interface LevelDef {
  id: GamerLevel;
  name: string;
  minXp: number;
  color: string;
  glow: string;
  perk: string;
}

export const LEVELS: LevelDef[] = [
  { id: 'bronze', name: 'Bronze', minXp: 0, color: '#cd7f32', glow: 'shadow-neon', perk: '5% de bienvenida en Cubitos' },
  { id: 'silver', name: 'Silver', minXp: 500, color: '#c0c0c0', glow: 'shadow-neon', perk: '+10% puntos por reserva' },
  { id: 'gold', name: 'Gold', minXp: 2000, color: '#f5c542', glow: 'shadow-neon-purple', perk: '+20% puntos y regalo de cumpleaños' },
  { id: 'elite', name: 'Elite', minXp: 5000, color: '#a855f7', glow: 'shadow-neon-pink', perk: 'Acceso VIP y eventos exclusivos' },
];

export function getLevelForXp(xp: number): LevelDef {
  return [...LEVELS].reverse().find((l) => xp >= l.minXp) ?? LEVELS[0]!;
}

export function getNextLevel(xp: number): LevelDef | null {
  const current = getLevelForXp(xp);
  const idx = LEVELS.findIndex((l) => l.id === current.id);
  return LEVELS[idx + 1] ?? null;
}

export function getLevelProgress(xp: number): { percent: number; toNext: number; next: LevelDef | null } {
  const current = getLevelForXp(xp);
  const next = getNextLevel(xp);
  if (!next) return { percent: 100, toNext: 0, next: null };
  const span = next.minXp - current.minXp;
  const progressed = xp - current.minXp;
  return {
    percent: Math.min(100, Math.round((progressed / span) * 100)),
    toNext: next.minXp - xp,
    next,
  };
}

/** Puntos y XP otorgados por cada hora de reserva confirmada. */
export function pointsForBooking(durationMinutes: number): { points: number; xp: number } {
  const hours = durationMinutes / 60;
  return { points: Math.floor(hours * 10), xp: Math.floor(hours * 25) };
}

/** Cada 5 compras (reservas confirmadas) se desbloquea 1 hora gratis. */
export function freeHoursUnlocked(totalBookings: number): number {
  return Math.floor(totalBookings / 5);
}

export function bookingsUntilFreeHour(totalBookings: number): number {
  const remainder = totalBookings % 5;
  return remainder === 0 ? 5 : 5 - remainder;
}
