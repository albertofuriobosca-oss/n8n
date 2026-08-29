import { Euro, CalendarCheck, Users, Trophy } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { centsToEuro } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

async function getStats() {
  try {
    const supabase = createClient();
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date();
    dayEnd.setHours(23, 59, 59, 999);

    const [{ data: payments }, { count: reservationsToday }, { count: totalUsers }, { count: activeTournaments }] = await Promise.all([
      supabase.from('payments').select('amount_cents').eq('status', 'paid'),
      supabase.from('reservations').select('*', { count: 'exact', head: true }).gte('starts_at', dayStart.toISOString()).lte('starts_at', dayEnd.toISOString()),
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('tournaments').select('*', { count: 'exact', head: true }).in('status', ['upcoming', 'open', 'in_progress']),
    ]);

    const revenue = (payments ?? []).reduce((sum, p) => sum + p.amount_cents, 0);
    return {
      revenue,
      reservationsToday: reservationsToday ?? 0,
      totalUsers: totalUsers ?? 0,
      activeTournaments: activeTournaments ?? 0,
    };
  } catch {
    return { revenue: 0, reservationsToday: 0, totalUsers: 0, activeTournaments: 0 };
  }
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    { icon: Euro, label: 'Ingresos totales', value: centsToEuro(stats.revenue), color: 'text-cube-gold' },
    { icon: CalendarCheck, label: 'Reservas hoy', value: stats.reservationsToday, color: 'text-cube-blueLight' },
    { icon: Users, label: 'Usuarios totales', value: stats.totalUsers, color: 'text-cube-purple' },
    { icon: Trophy, label: 'Torneos activos', value: stats.activeTournaments, color: 'text-cube-pink' },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="cube-panel p-6">
          <c.icon size={22} className={c.color} />
          <p className="mt-3 font-display text-2xl font-black text-white">{c.value}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-white/45">{c.label}</p>
        </div>
      ))}
    </div>
  );
}
