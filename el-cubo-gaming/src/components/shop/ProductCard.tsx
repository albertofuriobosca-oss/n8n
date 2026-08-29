'use client';

import { ShoppingCart, Candy, CupSoda, Shirt, Gift, Package } from 'lucide-react';
import { useCart } from '@/lib/cart/CartProvider';
import { GlowCard } from '@/components/ui/GlowCard';
import { centsToEuro } from '@/lib/pricing';
import type { Product } from '@/types/database';

const CATEGORY_ICONS: Record<Product['category'], typeof Package> = {
  snack: Candy,
  drink: CupSoda,
  merch: Shirt,
  gift_card: Gift,
  pack: Package,
};

export function ProductCard({ product, disabled }: { product: Product; disabled?: boolean }) {
  const { addItem } = useCart();
  const Icon = CATEGORY_ICONS[product.category];

  return (
    <GlowCard className="flex flex-col">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cube-blue/30 bg-cube-blue/10 text-cube-blueLight">
        <Icon size={20} />
      </div>
      <h3 className="font-display text-sm font-bold uppercase text-white">{product.name}</h3>
      {product.description && <p className="mt-1.5 flex-1 text-sm text-white/55">{product.description}</p>}
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg font-black text-white">{centsToEuro(product.price_cents)}</span>
        <button
          onClick={() => addItem(product)}
          disabled={disabled}
          title={disabled ? 'Conecta Supabase para habilitar la tienda' : undefined}
          className="btn-ghost !px-3 !py-1.5 text-xs disabled:opacity-40"
        >
          <ShoppingCart size={14} /> Añadir
        </button>
      </div>
    </GlowCard>
  );
}
