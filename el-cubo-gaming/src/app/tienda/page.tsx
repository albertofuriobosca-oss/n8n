import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { createClient } from '@/lib/supabase/server';
import { TiendaClient } from './tienda-client';
import type { Product } from '@/types/database';

export const metadata: Metadata = {
  title: 'Tienda',
  description: 'Snacks, bebidas, merchandising y tarjetas regalo de El Cubo Gaming, Alzira.',
};

export const dynamic = 'force-dynamic';

const FALLBACK_PRODUCTS: Product[] = [
  { id: 'demo-1', name: 'Refresco', description: 'Lata 33cl a elegir', category: 'drink', price_cents: 200, image_url: null, stock: null, is_active: true, sort_order: 1 },
  { id: 'demo-2', name: 'Bebida energética', description: 'Lata 50cl', category: 'drink', price_cents: 300, image_url: null, stock: null, is_active: true, sort_order: 2 },
  { id: 'demo-3', name: 'Snack salado', description: 'Patatas o similar', category: 'snack', price_cents: 250, image_url: null, stock: null, is_active: true, sort_order: 3 },
  { id: 'demo-4', name: 'Camiseta El Cubo Gaming', description: 'Merchandising oficial, varias tallas', category: 'merch', price_cents: 1990, image_url: null, stock: null, is_active: true, sort_order: 4 },
  { id: 'demo-5', name: 'Tarjeta regalo 20€', description: 'Válida para tiempo de juego o tienda', category: 'gift_card', price_cents: 2000, image_url: null, stock: null, is_active: true, sort_order: 5 },
  { id: 'demo-6', name: 'Pack Duo (2h Zona PRO + 2 bebidas)', description: 'Pack para jugar en pareja', category: 'pack', price_cents: 1200, image_url: null, stock: null, is_active: true, sort_order: 6 },
];

async function getProducts(): Promise<{ products: Product[]; live: boolean }> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from('products').select('*').eq('is_active', true).order('sort_order');
    if (error || !data || data.length === 0) return { products: FALLBACK_PRODUCTS, live: false };
    return { products: data, live: true };
  } catch {
    return { products: FALLBACK_PRODUCTS, live: false };
  }
}

export default async function TiendaPage() {
  const { products, live } = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Tienda" title="Recarga energía y llévate merch" description="Snacks, bebidas, camisetas, packs y tarjetas regalo." />
      <TiendaClient products={products} live={live} />
    </div>
  );
}
