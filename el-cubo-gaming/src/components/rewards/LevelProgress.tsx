import { LEVELS, getLevelForXp, getLevelProgress } from '@/lib/rewards';
import { cn } from '@/lib/utils';

export function LevelProgress({ xp, points }: { xp: number; points: number }) {
  const current = getLevelForXp(xp);
  const { percent, toNext, next } = getLevelProgress(xp);

  return (
    <div className="cube-panel p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/50">Nivel gamer</p>
          <p className="font-display text-2xl font-black uppercase" style={{ color: current.color }}>
            {current.name}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold uppercase tracking-widest text-white/50">Cubitos</p>
          <p className="font-display text-2xl font-black text-cube-gold">{points}</p>
        </div>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-cube-panel2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cube-blue to-cube-purple transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-white/50">
        {next ? `${toNext} XP para llegar a ${next.name}` : '¡Nivel máximo alcanzado!'}
      </p>

      <div className="mt-6 flex justify-between">
        {LEVELS.map((level) => (
          <div key={level.id} className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-black',
                level.id === current.id ? 'shadow-neon' : 'opacity-40',
              )}
              style={{ borderColor: level.color, color: level.color }}
            >
              {level.name[0]}
            </span>
            <span className="text-[10px] font-semibold uppercase text-white/50">{level.name}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-white/45">{current.perk}</p>
    </div>
  );
}
