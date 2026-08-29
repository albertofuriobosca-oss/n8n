'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.question} className="cube-panel overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 p-5 text-left"
          >
            <span className="font-semibold text-white/90">{item.question}</span>
            <ChevronDown size={18} className={cn('shrink-0 text-cube-blueLight transition-transform', open === i && 'rotate-180')} />
          </button>
          <div className={cn('grid transition-all duration-300', open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-white/60">{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
