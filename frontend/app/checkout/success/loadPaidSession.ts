import { getStripe } from '@/lib/stripe';

export interface PaidSession {
  planName: string;
  email: string;
  amount: string;
  requiresBooking: boolean;
}

function formatAmount(amountTotal: number | null, currency: string | null): string {
  if (amountTotal == null) return '';
  return (amountTotal / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: (currency ?? 'usd').toUpperCase(),
  });
}

/**
 * Returns the checkout session's display details, or null when there is no
 * session id, Stripe cannot find it, or it is not paid.
 */
export async function loadPaidSession(sessionId: string | undefined): Promise<PaidSession | null> {
  if (!sessionId) return null;

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid') return null;

    return {
      planName: session.metadata?.plan_name ?? '',
      email: session.customer_details?.email ?? '',
      amount: formatAmount(session.amount_total, session.currency),
      requiresBooking: session.metadata?.requires_booking === 'true',
    };
  } catch {
    return null;
  }
}
