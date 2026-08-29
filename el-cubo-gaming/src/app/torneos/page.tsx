import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TournamentCard } from '@/components/tournaments/TournamentCard';
import { createClient } from '@/lib/supabase/server';
import type { Tournament } from '@/types/database';

export const metadata: Metadata = {
  title: 'Torneos',
  description: 'Torneos de Valorant, Fortnite, League of Legends, EA Sports FC, Call of Duty y Counter Strike 2 en El Cubo Gaming, Alzira.',
};

export const dynamic = 'force-dynamic';

function inDays(days: number, hour = 18) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

/** Datos de ejemplo — se muestran si aún no hay torneos cargados en Supabase. */
const SAMPLE_TOURNAMENTS: Tournament[] = [
  {
    id: 'sample-valorant',
    title: 'Copa El Cubo · Valorant 5v5',
    game: 'valorant',
    description: 'Torneo por equipos, eliminación directa. ¡Trae a tu escuadra!',
    banner_url: null,
    format: '5v5',
    max_participants: 32,
    entry_fee_cents: 500,
    prize_pool: '150€ + horas gratis',
    starts_at: inDays(6),
    registration_deadline: inDays(5),
    status: 'open',
    rules: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'sample-fortnite',
    title: 'Fortnite Solo Showdown',
    game: 'fortnite',
    description: 'Battle royale individual, la mayor puntuación se lleva el premio.',
    banner_url: null,
    format: 'Battle Royale',
    max_participants: 50,
    entry_fee_cents: 300,
    prize_pool: '100€',
    starts_at: inDays(10),
    registration_deadline: inDays(9),
    status: 'open',
    rules: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'sample-lol',
    title: 'League of Legends · Clash Cubo',
    game: 'lol',
    description: 'Formato clásico 5v5 Summoner’s Rift.',
    banner_url: null,
    format: '5v5',
    max_participants: 40,
    entry_fee_cents: 500,
    prize_pool: '150€',
    starts_at: inDays(14),
    registration_deadline: inDays(12),
    status: 'upcoming',
    rules: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'sample-eafc',
    title: 'EA Sports FC · 1v1',
    game: 'eafc',
    description: 'Torneo individual de eliminación directa a partido único.',
    banner_url: null,
    format: '1v1',
    max_participants: 24,
    entry_fee_cents: 200,
    prize_pool: '80€',
    starts_at: inDays(4),
    registration_deadline: inDays(3),
    status: 'open',
    rules: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'sample-cod',
    title: 'Call of Duty · Search & Destroy',
    game: 'cod',
    description: 'Modo competitivo por equipos de 4.',
    banner_url: null,
    format: '4v4',
    max_participants: 32,
    entry_fee_cents: 400,
    prize_pool: '120€',
    starts_at: inDays(18),
    registration_deadline: inDays(16),
    status: 'upcoming',
    rules: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'sample-cs2',
    title: 'Counter Strike 2 · Ribera League',
    game: 'cs2',
    description: 'Liga por equipos con fase de grupos y playoffs.',
    banner_url: null,
    format: '5v5',
    max_participants: 40,
    entry_fee_cents: 500,
    prize_pool: '200€',
    starts_at: inDays(21),
    registration_deadline: inDays(19),
    status: 'upcoming',
    rules: null,
    created_at: new Date().toISOString(),
  },
];

async function getTournaments(): Promise<Tournament[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .in('status', ['upcoming', 'open', 'in_progress'])
      .order('starts_at', { ascending: true });
    if (error || !data || data.length === 0) return SAMPLE_TOURNAMENTS;
    return data;
  } catch {
    return SAMPLE_TOURNAMENTS;
  }
}

export default async function TorneosPage() {
  const tournaments = await getTournaments();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="eSports"
        title="Próximos torneos"
        description="Inscríbete online, compite por premios y sube en el ranking de El Cubo Gaming."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((t) => (
          <TournamentCard key={t.id} tournament={t} />
        ))}
      </div>
    </div>
  );
}
