'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/lib/cart/CartProvider';

export default function CheckoutSuccessPage() {
  const { clear } = useCart();

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <CheckCircle2 size={56} className="mb-4 text-cube-blueLight drop-shadow-[0_0_16px_rgba(59,130,255,0.6)]" />
      <h1 className="font-display text-2xl font-black uppercase tracking-tight">¡Pedido confirmado!</h1>
      <p className="mt-3 text-white/60">Gracias por tu compra. Te esperamos en El Cubo Gaming.</p>
      <div className="mt-8 flex gap-4">
        <Link href="/tienda" className="btn-ghost">
          Seguir comprando
        </Link>
        <Link href="/perfil" className="btn-neon-solid">
          Ver mi perfil
        </Link>
      </div>
    </div>
  );
}
