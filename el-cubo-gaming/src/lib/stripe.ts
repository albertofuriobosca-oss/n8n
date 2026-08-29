import Stripe from 'stripe';

let stripeClient: Stripe | null = null;

/** Cliente Stripe server-only. Lanza si falta STRIPE_SECRET_KEY (evita fallos silenciosos en producción). */
export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY no está configurada. Añádela a tus variables de entorno.');
    }
    stripeClient = new Stripe(key, { apiVersion: '2025-02-24.acacia' });
  }
  return stripeClient;
}
