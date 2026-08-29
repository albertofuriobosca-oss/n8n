import type { Metadata } from 'next';
import { MessageCircle, Instagram, Music2, Trophy } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnnouncementCard } from '@/components/community/AnnouncementCard';
import { createClient } from '@/lib/supabase/server';
import type { Announcement } from '@/types/database';

export const metadata: Metadata = {
  title: 'Comunidad',
  description: 'Noticias, novedades y comunidad de El Cubo Gaming en Alzira. Únete a nuestro Discord.',
};

export const dynamic = 'force-dynamic';

const FALLBACK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'demo-1',
    author_id: null,
    title: '¡Ya disponible el sistema de Cubitos!',
    body: 'Muy pronto podrás convertir cada partida en recompensas reales. Empieza a acumular XP jugando en cualquiera de nuestras zonas.',
    image_url: null,
    is_pinned: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    author_id: null,
    title: 'Nueva Zona Racing con Forza Horizon 6',
    body: 'Hemos añadido Forza Horizon 6 y Assetto Corsa a nuestros simuladores. ¡Ven a probarlos!',
    image_url: null,
    is_pinned: false,
    created_at: new Date().toISOString(),
  },
];

const TOP_PLAYERS = [
  { rank: 1, nickname: 'ShadowAlx', points: 4820 },
  { rank: 2, nickname: 'NovaKira', points: 4310 },
  { rank: 3, nickname: 'PixelRoy', points: 3990 },
];

async function getAnnouncements(): Promise<Announcement[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from('announcements').select('*').order('is_pinned', { ascending: false }).order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return FALLBACK_ANNOUNCEMENTS;
    return data;
  } catch {
    return FALLBACK_ANNOUNCEMENTS;
  }
}

export default async function ComunidadPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Comunidad" title="Lo último en El Cubo" description="Noticias, novedades y la comunidad gamer de Alzira." />

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {announcements.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>

        <aside className="space-y-6">
          <div className="cube-panel p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase text-white">
              <Trophy size={16} className="text-cube-gold" /> Top jugadores del mes
            </h3>
            <ul className="space-y-2">
              {TOP_PLAYERS.map((p) => (
                <li key={p.rank} className="flex items-center justify-between rounded-lg bg-cube-panel2 px-3 py-2 text-sm">
                  <span className="flex items-center gap-2 font-semibold text-white/80">
                    <span className="text-cube-gold">#{p.rank}</span> {p.nickname}
                  </span>
                  <span className="text-cube-blueLight">{p.points} pts</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cube-panel p-6 text-center">
            <MessageCircle size={28} className="mx-auto mb-3 text-cube-blueLight" />
            <h3 className="font-display text-sm font-bold uppercase text-white">Únete a nuestro Discord</h3>
            <p className="mt-2 text-sm text-white/55">Chatea con la comunidad, apúntate a torneos y entérate de todo.</p>
            <a href="#" className="btn-neon-solid mt-4 inline-flex w-full justify-center">
              Entrar al Discord
            </a>
          </div>

          <div className="flex justify-center gap-3">
            <a href="#" className="rounded-lg border border-cube-border p-2.5 text-white/70 hover:border-cube-blue/60 hover:text-white">
              <Instagram size={18} />
            </a>
            <a href="#" className="rounded-lg border border-cube-border p-2.5 text-white/70 hover:border-cube-blue/60 hover:text-white">
              <Music2 size={18} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
