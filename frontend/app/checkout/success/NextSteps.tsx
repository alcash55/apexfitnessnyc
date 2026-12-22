interface NextStepsProps {
  requiresBooking: boolean;
  bookingUrl: string | undefined;
}

function BookingStep({ bookingUrl }: { bookingUrl: string | undefined }): React.JSX.Element {
  if (!bookingUrl) {
    return <li>We&apos;ll send you a scheduling link to book your first session.</li>;
  }
  return (
    <li>
      Book your first session here:{' '}
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'var(--gold)' }}
      >
        choose a time
      </a>
      .
    </li>
  );
}

export default function NextSteps({
  requiresBooking,
  bookingUrl,
}: NextStepsProps): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '2.5rem',
        textAlign: 'left',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font-condensed)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          fontSize: '0.9rem',
          marginBottom: '1.5rem',
        }}
      >
        What happens next
      </h3>

      <ol
        style={{
          color: 'var(--cream)',
          fontSize: '0.95rem',
          lineHeight: 2,
          paddingLeft: '1.2rem',
        }}
      >
        <li>You&apos;ll get a payment receipt from Stripe by email.</li>
        <li>
          A coach will contact you within 24 hours to collect your intake details and starting
          metrics.
        </li>
        {requiresBooking && <BookingStep bookingUrl={bookingUrl} />}
        <li>Your program materials are delivered once intake is complete.</li>
      </ol>
    </div>
  );
}
