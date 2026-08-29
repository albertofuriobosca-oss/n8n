'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CalendarClock, Users, Trophy, TicketPercent } from 'lucide-react';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/reservas', label: 'Reservas', icon: CalendarClock },
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/torneos', label: 'Torneos', icon: Trophy },
  { href: '/admin/promociones', label: 'Promociones', icon: TicketPercent },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:h-fit lg:w-56 lg:flex-col lg:overflow-visible lg:pb-0">
      {LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex shrink-0 items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors',
              active ? 'bg-cube-blue/15 text-cube-blueLight' : 'text-white/60 hover:bg-cube-panel hover:text-white',
            )}
          >
            <link.icon size={16} />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
