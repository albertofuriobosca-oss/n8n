'use client';

import { useEffect, useState } from 'react';

function getRemaining(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff <= 0,
  };
}

export function CountdownTimer({ target }: { target: string }) {
  const targetDate = new Date(target);
  const [remaining, setRemaining] = useState(() => getRemaining(targetDate));

  useEffect(() => {
    const interval = setInterval(() => setRemaining(getRemaining(targetDate)), 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (remaining.done) {
    return <p className="font-display text-sm font-bold uppercase text-cube-pink">¡En curso!</p>;
  }

  const units = [
    { value: remaining.days, label: 'días' },
    { value: remaining.hours, label: 'h' },
    { value: remaining.minutes, label: 'min' },
    { value: remaining.seconds, label: 's' },
  ];

  return (
    <div className="flex gap-2">
      {units.map((u) => (
        <div key={u.label} className="flex flex-col items-center rounded-lg border border-cube-border bg-cube-panel2 px-2.5 py-1.5">
          <span className="font-display text-base font-black text-cube-blueLight">{String(u.value).padStart(2, '0')}</span>
          <span className="text-[9px] uppercase tracking-wide text-white/40">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
