import type { ReactNode } from 'react';

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 animate-pulse-glow rounded-full bg-cube-purple/20 blur-3xl" />
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-black uppercase tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-white/55">{subtitle}</p>
        </div>
        <div className="cube-panel p-6 sm:p-8">{children}</div>
      </div>
    </section>
  );
}
