'use client';

import Script from 'next/script';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { useCart } from '@/lib/cart/CartProvider';
import { useAuth } from '@/lib/auth/AuthProvider';

declare global {
  interface Window {
    paypal?: {
      Buttons: (config: Record<string, unknown>) => { render: (selector: string) => void };
    };
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export function PayPalButton() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendered = useRef(false);
  const { lines, totalCents, clear } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  const renderButton = () => {
    if (!window.paypal || rendered.current || !containerRef.current) return;
    rendered.current = true;

    window.paypal
      .Buttons({
        style: { color: 'blue', shape: 'pill', label: 'paypal', height: 44 },
        createOrder: (_: unknown, actions: { order: { create: (opts: unknown) => Promise<string> } }) =>
          actions.order.create({
            purchase_units: [{ amount: { value: (totalCents / 100).toFixed(2), currency_code: 'EUR' } }],
          }),
        onApprove: async (_: unknown, actions: { order: { capture: () => Promise<unknown> } }) => {
          await actions.order.capture();

          const { data: order } = await supabase
            .from('orders')
            .insert({
              user_id: user?.id ?? null,
              status: 'paid',
              total_cents: totalCents,
              payment_method: 'paypal',
              payment_status: 'paid',
            })
            .select()
            .single();

          if (order) {
            await supabase
              .from('order_items')
              .insert(lines.map((l) => ({ order_id: order.id, product_id: l.product.id, quantity: l.quantity, unit_price_cents: l.product.price_cents })));
          }

          toast.success('¡Pago con PayPal completado!');
          clear();
          router.push('/tienda/checkout/success');
        },
      })
      .render(`#${containerRef.current.id}`);
  };

  useEffect(() => {
    if (window.paypal) renderButton();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!CLIENT_ID) {
    return <p className="text-xs text-white/40">Configura NEXT_PUBLIC_PAYPAL_CLIENT_ID para activar PayPal.</p>;
  }

  return (
    <>
      <Script src={`https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=EUR`} onLoad={renderButton} />
      <div id="paypal-button-container" ref={containerRef} />
    </>
  );
}
