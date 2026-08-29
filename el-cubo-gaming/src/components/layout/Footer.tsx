import Link from 'next/link';
import { Instagram, MessageCircle, MapPin, Music2 } from 'lucide-react';

const columns = [
  {
    title: 'El Cubo',
    links: [
      { href: '/precios', label: 'Precios' },
      { href: '/reservas', label: 'Reservas' },
      { href: '/torneos', label: 'Torneos' },
      { href: '/recompensas', label: 'Recompensas' },
    ],
  },
  {
    title: 'Comunidad',
    links: [
      { href: '/comunidad', label: 'Noticias' },
      { href: '/tienda', label: 'Tienda' },
      { href: '/faq', label: 'Preguntas frecuentes' },
      { href: '/contacto', label: 'Contacto' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-cube-border bg-cube-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-black tracking-wider">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cube-blue/60 bg-cube-blue/10 text-cube-blueLight shadow-neon">
                EC
              </span>
              EL CUBO <span className="cube-glow-text">GAMING</span>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/60">
              <MapPin size={16} className="shrink-0 text-cube-blueLight" />
              Calle Pare Castells, N63 — Alzira, Valencia
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" aria-label="Instagram" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="TikTok" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <Music2 size={18} />
              </a>
              <a href="#" aria-label="Discord" className="rounded-lg border border-cube-border p-2 text-white/70 hover:border-cube-blue/60 hover:text-white">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-cube-blueLight">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Horario</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>Lunes a jueves: 16:00 — 00:00</li>
              <li>Viernes: 16:00 — 02:00</li>
              <li>Sábado: 11:00 — 02:00</li>
              <li>Domingo: 11:00 — 00:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cube-border pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} El Cubo Gaming. Todos los derechos reservados.</p>
          <p>Gaming center Alzira · eSports Valencia</p>
        </div>
      </div>
    </footer>
  );
}
