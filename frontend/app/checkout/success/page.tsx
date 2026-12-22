import { pageMetadata } from '@/lib/metadata';
import CheckoutConfirmed from './CheckoutConfirmed';
import CheckoutPending from './CheckoutPending';
import { loadPaidSession } from './loadPaidSession';

export const metadata = pageMetadata({
  title: 'Payment Confirmed | ApexFitnessNYC',
  description: 'Review your APEX checkout confirmation and next steps.',
  path: '/checkout/success',
  privatePage: true,
});

export const dynamic = 'force-dynamic';

/**
 * Post-checkout confirmation.
 *
 * We re-fetch the session from Stripe rather than trusting query params, so
 * this page cannot be spoofed by visiting the URL with a made-up session id.
 * Fulfillment itself still happens in the webhook — this page is only display.
 */
export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}): Promise<React.JSX.Element> {
  const { session_id: sessionId } = await searchParams;

  const session = await loadPaidSession(sessionId);
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 720, textAlign: 'center' }}>
        {session ? (
          <CheckoutConfirmed session={session} bookingUrl={bookingUrl} />
        ) : (
          <CheckoutPending />
        )}
      </div>
    </div>
  );
}
