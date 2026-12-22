import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { getDb } from '@/lib/getDb';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type VerifiedEvent = { ok: true; event: Stripe.Event } | { ok: false; response: NextResponse };

/** Stripe expands some references to objects; the webhook only needs the id. */
function stripeId(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === 'string' ? value : value.id;
}

/**
 * Checks config, the signature header and the signature itself. A failure
 * means the request was not signed by Stripe, so the caller must reject it.
 */
async function verifyWebhook(request: NextRequest): Promise<VerifiedEvent> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error('[webhook] STRIPE_WEBHOOK_SECRET is not set.');
    return {
      ok: false,
      response: NextResponse.json({ error: 'Webhook not configured.' }, { status: 500 }),
    };
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Missing stripe-signature header.' }, { status: 400 }),
    };
  }

  const rawBody = await request.text();

  try {
    return { ok: true, event: getStripe().webhooks.constructEvent(rawBody, signature, secret) };
  } catch (error) {
    console.error('[webhook] signature verification failed:', error);
    return {
      ok: false,
      response: NextResponse.json({ error: 'Invalid signature.' }, { status: 400 }),
    };
  }
}

function planColumns(session: Stripe.Checkout.Session): {
  plan_id: string | null;
  plan_name: string | null;
  requires_booking: boolean;
} {
  return {
    plan_id: session.metadata?.plan_id ?? null,
    plan_name: session.metadata?.plan_name ?? null,
    requires_booking: session.metadata?.requires_booking === 'true',
  };
}

function customerColumns(session: Stripe.Checkout.Session): {
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
} {
  return {
    customer_email: session.customer_details?.email ?? session.customer_email ?? null,
    customer_name: session.customer_details?.name ?? null,
    customer_phone: session.customer_details?.phone ?? null,
  };
}

async function recordOrder(session: Stripe.Checkout.Session): Promise<void> {
  const { error } = await getDb()
    .from('orders')
    .upsert(
      {
        stripe_session_id: session.id,
        stripe_payment_intent: stripeId(session.payment_intent),
        ...planColumns(session),
        amount_total: session.amount_total ?? 0,
        currency: session.currency ?? 'usd',
        ...customerColumns(session),
        status: 'paid',
      },
      // Stripe can deliver the same event more than once. Upserting on the
      // session id makes replays harmless.
      { onConflict: 'stripe_session_id' },
    );

  if (error) throw error;
  console.warn('[webhook] recorded order for session', session.id);
}

async function recordTrainingPayment(
  session: Stripe.Checkout.Session,
  clientId: string,
): Promise<void> {
  const planName = session.metadata?.plan_name;
  const { error } = await getDb()
    .from('training_payments')
    .insert({
      client_id: clientId,
      payment_date: new Date().toISOString().slice(0, 10),
      amount_cents: session.amount_total,
      note: planName ? `Payment for ${planName}` : null,
    });

  if (error) throw error;
  console.warn('[webhook] recorded training_payment for client', clientId);
}

async function fulfilCheckout(session: Stripe.Checkout.Session): Promise<void> {
  // Only fulfil once payment actually cleared.
  if (session.payment_status !== 'paid') return;

  await recordOrder(session);

  // Authenticated-client purchases (via /payments, /api/payments/checkout)
  // carry client_id in metadata; anonymous /programs purchases don't. This
  // branch is purely additive: the orders upsert above always runs the
  // same way regardless.
  const clientId = session.metadata?.client_id;
  if (clientId) await recordTrainingPayment(session, clientId);
}

async function markRefunded(charge: Stripe.Charge): Promise<void> {
  const paymentIntent = stripeId(charge.payment_intent);
  if (!paymentIntent) return;

  const { error } = await getDb()
    .from('orders')
    .update({ status: 'refunded' })
    .eq('stripe_payment_intent', paymentIntent);

  if (error) throw error;
}

async function handleEvent(event: Stripe.Event): Promise<void> {
  switch (event.type) {
    case 'checkout.session.completed':
      await fulfilCheckout(event.data.object);
      return;
    case 'charge.refunded':
      await markRefunded(event.data.object);
      return;
    default:
      // Unhandled event types are fine: acknowledge so Stripe stops retrying.
      return;
  }
}

/**
 * Stripe webhook receiver.
 *
 * This is the ONLY trustworthy signal that a payment succeeded. The browser
 * being redirected to /checkout/success proves nothing — anyone can visit that
 * URL directly. Fulfillment must hang off this endpoint.
 *
 * We read the raw request body with request.text(); parsing it first would
 * break signature verification.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const verified = await verifyWebhook(request);
  if (!verified.ok) return verified.response;
  const { event } = verified;

  try {
    await handleEvent(event);
    return NextResponse.json({ received: true });
  } catch (error) {
    // Return 500 so Stripe retries; the event was genuine, our handling failed.
    console.error('[webhook] handler failed for', event.type, error);
    return NextResponse.json({ error: 'Handler failed.' }, { status: 500 });
  }
}
