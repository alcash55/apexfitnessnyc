import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { getDb } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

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
export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error('[webhook] STRIPE_WEBHOOK_SECRET is not set.');
    return NextResponse.json({ error: 'Webhook not configured.' }, { status: 500 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header.' }, { status: 400 });
  }

  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch (err) {
    // A failure here means the request was not signed by Stripe. Reject it.
    console.error('[webhook] signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        // Only fulfil once payment actually cleared.
        if (session.payment_status !== 'paid') break;

        const { error } = await getDb()
          .from('orders')
          .upsert(
            {
              stripe_session_id: session.id,
              stripe_payment_intent: (session.payment_intent as string) ?? null,
              plan_id: session.metadata?.plan_id ?? null,
              plan_name: session.metadata?.plan_name ?? null,
              requires_booking: session.metadata?.requires_booking === 'true',
              amount_total: session.amount_total ?? 0,
              currency: session.currency ?? 'usd',
              customer_email: session.customer_details?.email ?? session.customer_email ?? null,
              customer_name: session.customer_details?.name ?? null,
              customer_phone: session.customer_details?.phone ?? null,
              status: 'paid',
            },
            // Stripe can deliver the same event more than once. Upserting on the
            // session id makes replays harmless.
            { onConflict: 'stripe_session_id' },
          );

        if (error) throw error;
        console.log('[webhook] recorded order for session', session.id);

        // Authenticated-client purchases (via /payments, /api/payments/checkout)
        // carry client_id in metadata; anonymous /programs purchases don't. This
        // branch is purely additive — the orders upsert above always runs the
        // same way regardless.
        //
        // Upserts on stripe_session_id with ignoreDuplicates so a retried or
        // concurrently-delivered copy of this event can't create a second
        // payment-history row for the same real payment (see orders upsert
        // above, same idea). A plain insert here previously meant Stripe's
        // at-least-once delivery could double-record one payment.
        if (session.metadata?.client_id) {
          const { error: paymentError } = await getDb()
            .from('training_payments')
            .upsert(
              {
                stripe_session_id: session.id,
                client_id: session.metadata.client_id,
                payment_date: new Date().toISOString().slice(0, 10),
                amount_cents: session.amount_total,
                note: session.metadata?.plan_name
                  ? `Payment for ${session.metadata.plan_name}`
                  : null,
              },
              { onConflict: 'stripe_session_id', ignoreDuplicates: true },
            );

          if (paymentError) throw paymentError;
          console.log('[webhook] recorded training_payment for client', session.metadata.client_id);
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        const paymentIntent = charge.payment_intent as string | null;
        if (!paymentIntent) break;

        // charge.amount_refunded is the charge's cumulative refunded total
        // (not a per-event delta), so re-applying it on a duplicate or
        // out-of-order delivery of this event converges on the same value
        // rather than double-counting. Compare it to the original charge
        // amount to tell a partial refund from a full one instead of
        // collapsing both into one "refunded" status.
        const amountRefunded = charge.amount_refunded ?? 0;
        const amountGross = charge.amount ?? 0;
        const status = amountGross > 0 && amountRefunded >= amountGross
          ? 'refunded'
          : 'partially_refunded';

        // Look up the session id so the same refund amount can be reflected
        // on the matching training_payments ledger row, if there is one.
        // orders_guard_refund_status (see migration) separately stops a
        // later checkout.session.completed replay from undoing this.
        const { data: order, error: lookupError } = await getDb()
          .from('orders')
          .select('stripe_session_id')
          .eq('stripe_payment_intent', paymentIntent)
          .maybeSingle<{ stripe_session_id: string }>();

        if (lookupError) throw lookupError;

        const { error } = await getDb()
          .from('orders')
          .update({ status, amount_refunded: amountRefunded })
          .eq('stripe_payment_intent', paymentIntent);

        if (error) throw error;

        if (order?.stripe_session_id) {
          const { error: paymentUpdateError } = await getDb()
            .from('training_payments')
            .update({ amount_refunded: amountRefunded })
            .eq('stripe_session_id', order.stripe_session_id);

          if (paymentUpdateError) throw paymentUpdateError;
        }
        break;
      }

      default:
        // Unhandled event types are fine — acknowledge so Stripe stops retrying.
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    // Return 500 so Stripe retries; the event was genuine, our handling failed.
    console.error('[webhook] handler failed for', event.type, err);
    return NextResponse.json({ error: 'Handler failed.' }, { status: 500 });
  }
}
