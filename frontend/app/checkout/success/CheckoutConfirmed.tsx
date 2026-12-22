import Link from 'next/link';
import NextSteps from './NextSteps';
import type { PaidSession } from './loadPaidSession';

export default function CheckoutConfirmed({
  session,
  bookingUrl,
}: {
  session: PaidSession;
  bookingUrl: string | undefined;
}): React.JSX.Element {
  const { amount, planName, email, requiresBooking } = session;
  return (
    <>
      <div className="section-label" style={{ justifyContent: 'center' }}>
        Confirmed
      </div>
      <h2 className="section-h2" style={{ margin: '0.5rem 0 1.5rem' }}>
        You&apos;re In
      </h2>

      <p className="section-sub" style={{ marginBottom: '2.5rem' }}>
        Payment received{amount && ` — ${amount}`}
        {planName && ` for the ${planName}`}.
        {email && (
          <>
            {' '}
            A receipt is on its way to <strong style={{ color: 'var(--cream)' }}>{email}</strong>.
          </>
        )}
      </p>

      <NextSteps requiresBooking={requiresBooking} bookingUrl={bookingUrl} />

      <p
        style={{
          marginTop: '2rem',
          color: 'var(--muted)',
          fontSize: '0.85rem',
          lineHeight: 1.7,
        }}
      >
        Questions before then?{' '}
        <Link href="/contact" style={{ color: 'var(--gold)' }}>
          Get in touch
        </Link>
        .
      </p>
    </>
  );
}
