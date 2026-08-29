'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart/CartProvider';
import { ProductCard } from '@/components/shop/ProductCard';
import { centsToEuro } from '@/lib/pricing';
import type { Product } from '@/types/database';

export function TiendaClient({ products, live }: { products: Product[]; live: boolean }) {
  const { lines, updateQuantity, removeItem, totalCents } = useCart();
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      <div className="space-y-10 lg:col-span-2">
        {!live && (
          <p className="rounded-lg border border-cube-gold/30 bg-cube-gold/10 px-4 py-2.5 text-xs text-cube-gold">
            Vista de demostración: conecta Supabase para activar el carrito y los pagos reales.
          </p>
        )}
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-cube-blueLight">
              {CATEGORY_LABELS[cat]}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {products
                .filter((p) => p.category === cat)
                .map((p) => (
                  <ProductCard key={p.id} product={p} disabled={!live} />
                ))}
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit lg:sticky lg:top-24">
        <div className="cube-panel p-6">
          <h3 className="mb-5 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-white">
            <ShoppingBag size={16} /> Tu carrito
          </h3>
          {lines.length === 0 ? (
            <p className="text-sm text-white/50">Tu carrito está vacío.</p>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <li key={line.product.id} className="flex items-center justify-between gap-2 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-white/85">{line.product.name}</p>
                    <p className="text-xs text-white/45">{centsToEuro(line.product.price_cents)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateQuantity(line.product.id, line.quantity - 1)} className="rounded border border-cube-border p-1 hover:border-cube-blue/50">
                      <Minus size={12} />
                    </button>
                    <span className="w-5 text-center text-xs">{line.quantity}</span>
                    <button onClick={() => updateQuantity(line.product.id, line.quantity + 1)} className="rounded border border-cube-border p-1 hover:border-cube-blue/50">
                      <Plus size={12} />
                    </button>
                    <button onClick={() => removeItem(line.product.id)} className="ml-1 text-red-400/70 hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex items-center justify-between border-t border-cube-border pt-4">
            <span className="text-sm font-semibold text-white/70">Total</span>
            <span className="font-display text-xl font-black text-white">{centsToEuro(totalCents)}</span>
          </div>

          <Link
            href="/tienda/checkout"
            aria-disabled={lines.length === 0}
            className={`btn-neon-solid mt-5 w-full ${lines.length === 0 ? 'pointer-events-none opacity-40' : ''}`}
          >
            Ir a pagar
          </Link>
        </div>
      </aside>
    </div>
  );
}

const CATEGORY_LABELS: Record<Product['category'], string> = {
  snack: 'Snacks',
  drink: 'Bebidas',
  merch: 'Merchandising',
  gift_card: 'Tarjetas regalo',
  pack: 'Packs gaming',
};
