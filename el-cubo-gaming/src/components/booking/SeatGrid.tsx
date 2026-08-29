'use client';

import { Monitor, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Station } from '@/types/database';

interface SeatGridProps {
  stations: Station[];
  occupiedIds: Set<string>;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function SeatGrid({ stations, occupiedIds, selectedId, onSelect }: SeatGridProps) {
  if (stations.length === 0) {
    return <p className="text-sm text-white/50">No hay puestos configurados para esta zona todavía.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {stations.map((station) => {
        const occupied = occupiedIds.has(station.id);
        const selected = selectedId === station.id;
        return (
          <button
            key={station.id}
            type="button"
            disabled={occupied}
            onClick={() => onSelect(station.id)}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-all',
              occupied && 'cursor-not-allowed border-cube-border/50 bg-cube-panel2/50 text-white/25',
              !occupied && !selected && 'border-cube-border bg-cube-panel2 text-white/70 hover:border-cube-blue/50 hover:text-white',
              selected && 'border-cube-blue bg-cube-blue/15 text-cube-blueLight shadow-neon',
            )}
          >
            {selected ? <Check size={18} /> : <Monitor size={18} />}
            {station.label}
          </button>
        );
      })}
      <div className="col-span-full mt-2 flex gap-5 text-xs text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cube-panel2 ring-1 ring-cube-border" /> Libre
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cube-blue" /> Seleccionado
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" /> Ocupado
        </span>
      </div>
    </div>
  );
}
