import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const body = await request.text();

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: 'Falta configurar el webhook de Stripe.' }, { status: 400 });
  }

  const stripe = getStripe();
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: 'Firma de webhook inválida.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as {
      id: string;
      amount_total: number | null;
      metadata: Record<string, string> | null;
    };

    const supabase = createServiceClient();
    const userId = session.metadata?.userId || null;
    const cart = session.metadata?.cart ? (JSON.parse(session.metadata.cart) as { id: string; q: number }[]) : [];

    const { data: order } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        status: 'paid',
        total_cents: session.amount_total ?? 0,
        payment_method: 'stripe',
        payment_status: 'paid',
        stripe_session_id: session.id,
      })
      .select()
      .single();

    if (order && cart.length > 0) {
      const { data: products } = await supabase
        .from('products')
        .select('id, price_cents')
        .in('id', cart.map((c) => c.id));

      const items = cart
        .map((c) => {
          const product = products?.find((p) => p.id === c.id);
          if (!product) return null;
          return { order_id: order.id, product_id: c.id, quantity: c.q, unit_price_cents: product.price_cents };
        })
        .filter(Boolean);

      if (items.length > 0) await supabase.from('order_items').insert(items);
      await supabase.from('payments').insert({
        user_id: userId,
        order_id: order.id,
        amount_cents: session.amount_total ?? 0,
        method: 'stripe',
        status: 'paid',
        provider_reference: session.id,
      });
    }
  }

  return NextResponse.json({ received: true });
}
