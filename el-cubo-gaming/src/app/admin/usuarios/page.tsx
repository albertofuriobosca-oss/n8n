'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, ShieldCheck, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import type { Profile } from '@/types/database';

export default function AdminUsuariosPage() {
  const supabase = useMemo(() => createClient(), []);
  const [users, setUsers] = useState<Profile[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200)
      .then(({ data }) => {
        setUsers((data as Profile[]) ?? []);
        setLoading(false);
      });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  const toggleAdmin = async (user: Profile) => {
    const role = user.role === 'admin' ? 'member' : 'admin';
    const { error } = await supabase.from('profiles').update({ role }).eq('id', user.id);
    if (error) {
      toast.error('No se pudo actualizar el rol.');
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, role } : u)));
  };

  const addPoints = async (user: Profile) => {
    const amount = window.prompt(`¿Cuántos Cubitos añadir a ${user.nickname}?`, '100');
    const points = Number(amount);
    if (!points || Number.isNaN(points)) return;

    await supabase.from('reward_transactions').insert({ user_id: user.id, points, xp: 0, reason: 'admin_adjustment' });
    toast.success(`+${points} Cubitos para ${user.nickname}`);
    load();
  };

  const filtered = users.filter(
    (u) => u.nickname.toLowerCase().includes(query.toLowerCase()) || u.full_name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="cube-panel overflow-x-auto p-4">
      <div className="mb-4 flex items-center gap-2 px-2">
        <Search size={16} className="text-white/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre o nickname..."
          className="input-cube !w-64"
        />
      </div>
      {loading ? (
        <p className="px-2 text-sm text-white/40">Cargando...</p>
      ) : (
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-cube-border text-xs uppercase tracking-wide text-white/40">
              <th className="p-2">Usuario</th>
              <th className="p-2">Nivel</th>
              <th className="p-2">Puntos</th>
              <th className="p-2">Horas</th>
              <th className="p-2">Rol</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-cube-border/60">
                <td className="p-2">
                  <p className="font-semibold text-white/85">{u.nickname}</p>
                  <p className="text-xs text-white/40">{u.full_name}</p>
                </td>
                <td className="p-2 capitalize text-white/70">{u.level}</td>
                <td className="p-2 text-cube-gold">{u.points}</td>
                <td className="p-2 text-white/70">{u.hours_played.toFixed(0)}h</td>
                <td className="p-2">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${u.role === 'admin' ? 'bg-cube-purple/20 text-cube-purple' : 'bg-white/10 text-white/50'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="flex gap-2 p-2">
                  <button onClick={() => addPoints(u)} title="Añadir Cubitos" className="rounded-lg border border-cube-border p-1.5 text-white/60 hover:border-cube-gold/60 hover:text-cube-gold">
                    <Plus size={14} />
                  </button>
                  <button onClick={() => toggleAdmin(u)} title="Alternar admin" className="rounded-lg border border-cube-border p-1.5 text-white/60 hover:border-cube-purple/60 hover:text-cube-purple">
                    <ShieldCheck size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
