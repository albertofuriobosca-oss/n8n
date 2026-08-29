import type { ZoneType } from '@/types/database';

export interface StaticRate {
  label: string;
  price: number;
  note?: string;
  featured?: boolean;
}

export interface StaticBonus {
  label: string;
  duration: string;
  price: number;
}

export interface ZoneInfo {
  id: ZoneType;
  name: string;
  tagline: string;
  color: string;
  rates: StaticRate[];
  bonuses: StaticBonus[];
  disclaimer?: string;
}

/** Tarifas oficiales de "El Cubo Gaming", tal como aparecen en las infografías. */
export const ZONES: ZoneInfo[] = [
  {
    id: 'pro',
    name: 'Zona PRO',
    tagline: 'PCs gaming de alto rendimiento',
    color: 'blue',
    rates: [
      { label: '1 Hora', price: 4 },
      { label: '3 Horas', price: 9, note: 'Incluye bebida', featured: true },
      { label: '7 Horas', price: 13, note: 'Incluye bebida' },
      { label: 'Día completo', price: 18, note: 'Incluye bebida y snack' },
    ],
    bonuses: [
      { label: 'Bono Gamer', duration: '2 horas', price: 7 },
      { label: 'Bono Pro', duration: '5 horas', price: 11 },
      { label: 'Bono Full', duration: '20 horas', price: 30 },
      { label: 'Bono VIP', duration: '50 horas', price: 50 },
    ],
  },
  {
    id: 'ps5',
    name: 'Zona PS5',
    tagline: 'PlayStation 5 en pantalla grande',
    color: 'blue',
    disclaimer: 'Las tarifas no incluyen consumición.',
    rates: [
      { label: '1H · 2 personas, 2 mandos', price: 5 },
      { label: '1H solo · sin mando', price: 3 },
      { label: '3H · hasta 4 personas', price: 10, note: 'Incluye 4 mandos', featured: true },
      { label: '5 Horas', price: 12 },
      { label: '10 Horas', price: 15 },
    ],
    bonuses: [
      { label: 'Bono Gamer', duration: '2 horas', price: 8 },
      { label: 'Bono Pro', duration: '7 horas', price: 14 },
      { label: 'Bono Full', duration: '20 horas', price: 25 },
      { label: 'Bono VIP', duration: '50 horas', price: 50 },
    ],
  },
  {
    id: 'racing',
    name: 'Zona Racing',
    tagline: 'Simuladores de conducción profesionales',
    color: 'blue',
    disclaimer: 'Las tarifas no incluyen consumición.',
    rates: [
      { label: '15 minutos', price: 3 },
      { label: '30 minutos', price: 5 },
      { label: '1 Hora', price: 8 },
      { label: '3 Horas', price: 20 },
    ],
    bonuses: [
      { label: 'Bono Driver', duration: '5 horas', price: 25 },
      { label: 'Bono Profesional', duration: '10 horas', price: 40 },
    ],
  },
];

export const HOME_PRICING_HIGHLIGHTS = [
  { label: '1 hora', price: 3, description: 'Empieza a jugar ya' },
  { label: '2 horas', price: 5, description: 'La opción más popular' },
  { label: 'Noche gaming', price: 15, description: 'Hasta el amanecer' },
  { label: 'Bono mensual', price: 49, description: 'Horas ilimitadas cada mes' },
];

export const RACING_GAMES = [
  {
    title: 'Forza Horizon 5',
    tag: 'Mundo abierto',
    description: 'Miles de km, eventos y coches de ensueño. La libertad es tuya.',
  },
  {
    title: 'Forza Horizon 6',
    tag: 'Nueva ubicación',
    description: 'Nueva ubicación, nuevas emociones, más coches, más acción. El Horizon nunca termina.',
  },
  {
    title: 'Assetto Corsa',
    tag: 'Simulación pura',
    description: 'Física real, precisión al límite. Para los que buscan lo real.',
  },
];

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(
    amount,
  );
}

export function centsToEuro(cents: number): string {
  return formatEuro(cents / 100);
}
