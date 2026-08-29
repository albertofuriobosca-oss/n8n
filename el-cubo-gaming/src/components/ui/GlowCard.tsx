import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface GlowCardProps extends HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
}

export function GlowCard({ className, featured, children, ...props }: GlowCardProps) {
  return (
    <div
      className={cn(
        'cube-panel group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cube-blue/60 hover:shadow-neon',
        featured && 'border-cube-purple/60 shadow-neon-purple',
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cube-blue/0 via-transparent to-cube-purple/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-cube-blue/5 group-hover:to-cube-purple/5" />
      <div className="relative">{children}</div>
    </div>
  );
}
