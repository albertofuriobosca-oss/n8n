'use client';

import { useEffect, useState } from 'react';
import { Gift, Gamepad2, Flag, Coffee, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import { GlowCard } from '@/components/ui/GlowCard';
import type { RewardCatalogItem } from '@/types/database';

const ICONS: Record<string, typeof Gift> = {
  free_hour: Gamepad2,
  racing_time: Flag,
  ps5_session: Gamepad2,
  drink: Coffee,
  snack: Coffee,
  other: Sparkles,
};

export function RewardsCatalog() {
  const supabase = createClient();
  const { user, profile, refreshProfile } = useAuth();
  const [items, setItems] = useState<RewardCatalogItem[]>([]);
  const [redeemingId, setRedeemingId] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('rewards_catalog')
      .select('*')
      .eq('is_active', true)
      .order('cost_points')
      .then(({ data }) => setItems((data as RewardCatalogItem[] | null) ?? []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRedeem = async (reward: RewardCatalogItem) => {
    if (!user || !profile) {
      toast.error('Inicia sesión para canjear recompensas.');
      return;
    }
    if (profile.points < reward.cost_points) {
      toast.error('No tienes suficientes Cubitos todavía.');
      return;
    }

    setRedeemingId(reward.id);
    const { data: redemption, error } = await supabase
      .from('reward_redemptions')
      .insert({ user_id: user.id, reward_id: reward.id, status: 'pending' })
      .select()
      .single();

    if (!error && redemption) {
      await supabase.from('reward_transactions').insert({
        user_id: user.id,
        points: -reward.cost_points,
        xp: 0,
        reason: 'redeem',
        reference_id: redemption.id,
      });
      toast.success(`¡Canjeado! "${reward.title}" te espera en recepción.`);
      await refreshProfile();
    } else {
      toast.error('No se pudo canjear la recompensa.');
    }
    setRedeemingId(null);
  };

  if (items.length === 0) return null;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = ICONS[item.reward_type] ?? Gift;
        const canAfford = (profile?.points ?? 0) >= item.cost_points;
        return (
          <GlowCard key={item.id}>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cube-gold/40 bg-cube-gold/10 text-cube-gold">
              <Icon size={20} />
            </div>
            <h3 className="font-display text-sm font-bold uppercase text-white">{item.title}</h3>
            <p className="mt-1.5 text-sm text-white/55">{item.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display text-lg font-black text-cube-gold">{item.cost_points} pts</span>
              <button
                onClick={() => handleRedeem(item)}
                disabled={redeemingId === item.id || !canAfford}
                className="btn-ghost !px-3 !py-1.5 text-xs disabled:opacity-40"
              >
                {redeemingId === item.id ? 'Canjeando...' : 'Canjear'}
              </button>
            </div>
          </GlowCard>
        );
      })}
    </div>
  );
}
