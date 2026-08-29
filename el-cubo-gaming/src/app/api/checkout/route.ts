import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';

// 'bizum' es un método de pago válido en la API de Stripe para cuentas España,
// aunque todavía no aparece en los tipos de la versión instalada del SDK.
const PAYMENT_METHOD_TYPES = ['card', 'bizum'] as Stripe.Checkout.SessionCreateParams.PaymentMethodType[];

interface CheckoutItem {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

export async function POST(request: Request) {
  const body = (await request.json()) as { items: CheckoutItem[]; userId?: string };

  if (!body.items?.length) {
    return NextResponse.json({ error: 'El carrito está vacío.' }, { status: 400 });
  }

  const origin = request.headers.get('origin') ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: PAYMENT_METHOD_TYPES,
      line_items: body.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: 'eur',
          unit_amount: item.priceCents,
          product_data: { name: item.name },
        },
      })),
      success_url: `${origin}/tienda/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/tienda/checkout`,
      metadata: {
        userId: body.userId ?? '',
        cart: JSON.stringify(body.items.map((i) => ({ id: i.productId, q: i.quantity }))),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error creando la sesión de pago.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
