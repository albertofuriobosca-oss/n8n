'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, Smartphone, Store, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/lib/cart/CartProvider';
import { useAuth } from '@/lib/auth/AuthProvider';
import { createClient } from '@/lib/supabase/client';
import { centsToEuro } from '@/lib/pricing';
import { PayPalButton } from '@/components/shop/PayPalButton';
import { cn } from '@/lib/utils';

type Method = 'stripe' | 'paypal' | 'local';

export default function CheckoutPage() {
  const { lines, totalCents, clear } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const supabase = createClient();
  const [method, setMethod] = useState<Method>('stripe');
  const [loading, setLoading] = useState(false);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-white/60">Tu carrito está vacío.</p>
        <Link href="/tienda" className="btn-neon-solid mt-6 inline-flex">
          Volver a la tienda
        </Link>
      </div>
    );
  }

  const handleStripe = async () => {
    setLoading(true);
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user?.id,
        items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, priceCents: l.product.price_cents, quantity: l.quantity })),
      }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok || !data.url) {
      toast.error(data.error ?? 'No se pudo iniciar el pago. Revisa la configuración de Stripe.');
      return;
    }
    window.location.href = data.url;
  };

  const handleLocal = async () => {
    setLoading(true);
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        user_id: user?.id ?? null,
        status: 'pending',
        total_cents: totalCents,
        payment_method: 'local',
        payment_status: 'pending',
      })
      .select()
      .single();
    setLoading(false);

    if (error || !order) {
      toast.error('No se pudo registrar el pedido.');
      return;
    }

    await supabase
      .from('order_items')
      .insert(lines.map((l) => ({ order_id: order.id, product_id: l.product.id, quantity: l.quantity, unit_price_cents: l.product.price_cents })));

    toast.success('Pedido registrado. Paga al recogerlo en El Cubo.');
    clear();
    router.push('/tienda/checkout/success');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/tienda" className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
        <ArrowLeft size={14} /> Volver a la tienda
      </Link>
      <h1 className="mb-8 font-display text-2xl font-black uppercase tracking-tight">Finalizar compra</h1>

      <div className="cube-panel mb-6 p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/70">Resumen</h2>
        <ul className="space-y-2 text-sm">
          {lines.map((l) => (
            <li key={l.product.id} className="flex justify-between text-white/70">
              <span>
                {l.quantity}× {l.product.name}
              </span>
              <span>{centsToEuro(l.product.price_cents * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-cube-border pt-4 font-bold">
          <span>Total</span>
          <span className="font-display text-xl text-white">{centsToEuro(totalCents)}</span>
        </div>
      </div>

      <div className="cube-panel p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/70">Método de pago</h2>
        <div className="mb-6 grid grid-cols-3 gap-3">
          {[
            { id: 'stripe' as const, label: 'Tarjeta / Bizum', icon: CreditCard },
            { id: 'paypal' as const, label: 'PayPal', icon: Smartphone },
            { id: 'local' as const, label: 'Pago en local', icon: Store },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={cn(
                'flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-bold uppercase transition-all',
                method === m.id ? 'border-cube-blue bg-cube-blue/15 text-cube-blueLight shadow-neon' : 'border-cube-border bg-cube-panel2 text-white/60',
              )}
            >
              <m.icon size={20} />
              {m.label}
            </button>
          ))}
        </div>

        {method === 'stripe' && (
          <button onClick={handleStripe} disabled={loading} className="btn-neon-solid w-full disabled:opacity-50">
            {loading ? 'Redirigiendo...' : `Pagar ${centsToEuro(totalCents)} con tarjeta o Bizum`}
          </button>
        )}
        {method === 'paypal' && <PayPalButton />}
        {method === 'local' && (
          <button onClick={handleLocal} disabled={loading} className="btn-neon-solid w-full disabled:opacity-50">
            {loading ? 'Registrando...' : 'Confirmar pedido y pagar en el local'}
          </button>
        )}
      </div>
    </div>
  );
}
