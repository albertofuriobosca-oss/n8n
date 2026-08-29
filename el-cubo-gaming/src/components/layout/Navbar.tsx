'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ShoppingCart, User as UserIcon, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { useAuth } from '@/lib/auth/AuthProvider';
import { useCart } from '@/lib/cart/CartProvider';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const { user, profile } = useAuth();
  const { totalItems } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const supabase = createClient();

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/reservas', label: t.nav.reservas },
    { href: '/torneos', label: t.nav.torneos },
    { href: '/recompensas', label: t.nav.recompensas },
    { href: '/precios', label: t.nav.precios },
    { href: '/comunidad', label: t.nav.comunidad },
    { href: '/tienda', label: t.nav.tienda },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cube-border/70 bg-cube-bg/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-black tracking-wider">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cube-blue/60 bg-cube-blue/10 text-cube-blueLight shadow-neon">
            EC
          </span>
          <span className="hidden sm:inline">
            EL CUBO <span className="cube-glow-text">GAMING</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-cube-panel hover:text-white',
                pathname === link.href && 'bg-cube-panel text-cube-blueLight',
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLocale(locale === 'es' ? 'va' : 'es')}
            className="hidden items-center gap-1 rounded-lg border border-cube-border px-2.5 py-1.5 text-xs font-bold uppercase text-white/70 hover:border-cube-blue/60 hover:text-white sm:flex"
            aria-label="Cambiar idioma"
          >
            <Globe size={14} />
            {locale}
          </button>

          <Link
            href="/tienda"
            className="relative rounded-lg p-2 text-white/70 hover:bg-cube-panel hover:text-white"
            aria-label="Carrito"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-cube-pink text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/perfil" className="flex items-center gap-2 rounded-lg border border-cube-border px-3 py-1.5 text-sm hover:border-cube-blue/60">
                <UserIcon size={16} />
                {profile?.nickname ?? t.nav.perfil}
              </Link>
              {profile?.role === 'admin' && (
                <Link href="/admin" className="btn-ghost !px-3 !py-1.5 text-xs">
                  {t.nav.admin}
                </Link>
              )}
              <button onClick={handleLogout} className="text-xs font-semibold text-white/50 hover:text-white">
                {t.nav.logout}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className="btn-ghost !px-4 !py-2 text-xs">
                {t.nav.login}
              </Link>
              <Link href="/registro" className="btn-neon-solid !px-4 !py-2 text-xs">
                {t.nav.registro}
              </Link>
            </div>
          )}

          <button
            className="rounded-lg p-2 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-cube-border bg-cube-bg px-4 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-cube-panel"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 h-px bg-cube-border" />
            {user ? (
              <>
                <Link href="/perfil" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-cube-panel">
                  {t.nav.perfil}
                </Link>
                {profile?.role === 'admin' && (
                  <Link href="/admin" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-cube-panel">
                    {t.nav.admin}
                  </Link>
                )}
                <button onClick={handleLogout} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-white/60 hover:bg-cube-panel">
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link href="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1 text-xs">
                  {t.nav.login}
                </Link>
                <Link href="/registro" onClick={() => setOpen(false)} className="btn-neon-solid flex-1 text-xs">
                  {t.nav.registro}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
