'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import type { Tournament } from '@/types/database';

const GAMES = ['valorant', 'fortnite', 'lol', 'eafc', 'cod', 'cs2'];

const emptyForm = { title: '', game: GAMES[0]!, maxParticipants: 32, entryFee: 0, prizePool: '', startsAt: '', deadline: '' };

export default function AdminTorneosPage() {
  const supabase = useMemo(() => createClient(), []);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [creating, setCreating] = useState(false);

  const load = () => {
    supabase.from('tournaments').select('*').order('starts_at', { ascending: false }).then(({ data }) => setTournaments((data as Tournament[]) ?? []));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.startsAt || !form.deadline) {
      toast.error('Completa título, fecha de inicio y fecha límite de inscripción.');
      return;
    }
    setCreating(true);
    const { error } = await supabase.from('tournaments').insert({
      title: form.title,
      game: form.game,
      max_participants: form.maxParticipants,
      entry_fee_cents: Math.round(form.entryFee * 100),
      prize_pool: form.prizePool || null,
      starts_at: new Date(form.startsAt).toISOString(),
      registration_deadline: new Date(form.deadline).toISOString(),
      status: 'open',
    });
    setCreating(false);

    if (error) {
      toast.error('No se pudo crear el torneo.');
      return;
    }
    toast.success('Torneo creado.');
    setForm(emptyForm);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('tournaments').delete().eq('id', id);
    load();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="cube-panel grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="col-span-full font-display text-sm font-bold uppercase tracking-wide text-white">Crear torneo</h2>
        <input required placeholder="Título" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="input-cube" />
        <select value={form.game} onChange={(e) => setForm((f) => ({ ...f, game: e.target.value }))} className="input-cube">
          {GAMES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <input
          type="number"
          min={2}
          placeholder="Máx. participantes"
          value={form.maxParticipants}
          onChange={(e) => setForm((f) => ({ ...f, maxParticipants: Number(e.target.value) }))}
          className="input-cube"
        />
        <input
          type="number"
          min={0}
          step={0.5}
          placeholder="Cuota inscripción (€)"
          value={form.entryFee}
          onChange={(e) => setForm((f) => ({ ...f, entryFee: Number(e.target.value) }))}
          className="input-cube"
        />
        <input placeholder="Premio" value={form.prizePool} onChange={(e) => setForm((f) => ({ ...f, prizePool: e.target.value }))} className="input-cube" />
        <input type="datetime-local" value={form.startsAt} onChange={(e) => setForm((f) => ({ ...f, startsAt: e.target.value }))} className="input-cube" />
        <input type="datetime-local" value={form.deadline} onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))} className="input-cube" />
        <button type="submit" disabled={creating} className="btn-neon-solid col-span-full sm:w-fit">
          <Plus size={16} /> {creating ? 'Creando...' : 'Crear torneo'}
        </button>
      </form>

      <div className="cube-panel divide-y divide-cube-border/60 p-2">
        {tournaments.map((t) => (
          <div key={t.id} className="flex items-center justify-between gap-3 p-3">
            <div>
              <p className="font-semibold text-white/85">{t.title}</p>
              <p className="text-xs text-white/40">
                {t.game} · {t.status} · {new Date(t.starts_at).toLocaleString('es-ES')}
              </p>
            </div>
            <button onClick={() => handleDelete(t.id)} className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
