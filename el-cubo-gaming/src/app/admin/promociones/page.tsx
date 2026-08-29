'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Plus, Trash2, Megaphone } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import type { Promotion, Announcement } from '@/types/database';

const emptyPromo = { title: '', description: '', code: '', discountPercent: 10 };
const emptyAnnouncement = { title: '', body: '' };

export default function AdminPromocionesPage() {
  const supabase = useMemo(() => createClient(), []);
  const { user } = useAuth();
  const [promos, setPromos] = useState<Promotion[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [promoForm, setPromoForm] = useState(emptyPromo);
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement);

  const load = () => {
    supabase.from('promotions').select('*').order('created_at', { ascending: false }).then(({ data }) => setPromos((data as Promotion[]) ?? []));
    supabase.from('announcements').select('*').order('created_at', { ascending: false }).then(({ data }) => setAnnouncements((data as Announcement[]) ?? []));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  const handleCreatePromo = async (e: FormEvent) => {
    e.preventDefault();
    if (!promoForm.title) return;
    const { error } = await supabase.from('promotions').insert({
      title: promoForm.title,
      description: promoForm.description || null,
      code: promoForm.code || null,
      discount_percent: promoForm.discountPercent,
      status: 'active',
    });
    if (error) {
      toast.error('No se pudo crear la promoción.');
      return;
    }
    toast.success('Promoción creada.');
    setPromoForm(emptyPromo);
    load();
  };

  const handleCreateAnnouncement = async (e: FormEvent) => {
    e.preventDefault();
    if (!announcementForm.title || !announcementForm.body) return;
    const { error } = await supabase.from('announcements').insert({
      title: announcementForm.title,
      body: announcementForm.body,
      author_id: user?.id,
    });
    if (error) {
      toast.error('No se pudo publicar el anuncio.');
      return;
    }
    toast.success('Anuncio publicado en la comunidad.');
    setAnnouncementForm(emptyAnnouncement);
    load();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <form onSubmit={handleCreatePromo} className="cube-panel space-y-3 p-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white">Nueva promoción</h2>
          <input required placeholder="Título" value={promoForm.title} onChange={(e) => setPromoForm((f) => ({ ...f, title: e.target.value }))} className="input-cube" />
          <input placeholder="Descripción" value={promoForm.description} onChange={(e) => setPromoForm((f) => ({ ...f, description: e.target.value }))} className="input-cube" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Código (opcional)" value={promoForm.code} onChange={(e) => setPromoForm((f) => ({ ...f, code: e.target.value }))} className="input-cube" />
            <input
              type="number"
              min={1}
              max={100}
              value={promoForm.discountPercent}
              onChange={(e) => setPromoForm((f) => ({ ...f, discountPercent: Number(e.target.value) }))}
              className="input-cube"
            />
          </div>
          <button type="submit" className="btn-neon-solid w-full">
            <Plus size={16} /> Crear promoción
          </button>
        </form>

        <div className="cube-panel divide-y divide-cube-border/60 p-2">
          {promos.map((p) => (
            <div key={p.id} className="flex items-center justify-between p-3">
              <div>
                <p className="font-semibold text-white/85">{p.title}</p>
                <p className="text-xs text-white/40">
                  {p.code ? `Código: ${p.code} · ` : ''}
                  {p.discount_percent}% dto. · {p.status}
                </p>
              </div>
              <button
                onClick={async () => {
                  await supabase.from('promotions').delete().eq('id', p.id);
                  load();
                }}
                className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <form onSubmit={handleCreateAnnouncement} className="cube-panel space-y-3 p-6">
          <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-white">
            <Megaphone size={16} /> Enviar anuncio a la comunidad
          </h2>
          <input required placeholder="Título" value={announcementForm.title} onChange={(e) => setAnnouncementForm((f) => ({ ...f, title: e.target.value }))} className="input-cube" />
          <textarea
            required
            rows={4}
            placeholder="Mensaje"
            value={announcementForm.body}
            onChange={(e) => setAnnouncementForm((f) => ({ ...f, body: e.target.value }))}
            className="input-cube resize-none"
          />
          <button type="submit" className="btn-neon-solid w-full">
            Publicar anuncio
          </button>
        </form>

        <div className="cube-panel divide-y divide-cube-border/60 p-2">
          {announcements.map((a) => (
            <div key={a.id} className="p-3">
              <p className="font-semibold text-white/85">{a.title}</p>
              <p className="text-xs text-white/45">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
