import Link from 'next/link';

export default function CheckoutPending(): React.JSX.Element {
  return (
    <>
      <div className="section-label" style={{ justifyContent: 'center' }}>
        Pending
      </div>
      <h2 className="section-h2" style={{ margin: '0.5rem 0 1.5rem' }}>
        We couldn&apos;t confirm this payment
      </h2>
      <p className="section-sub" style={{ marginBottom: '2rem' }}>
        If you just paid, your bank may still be processing it and your receipt will arrive shortly.
        If you were charged and don&apos;t hear from us within an hour, contact us and we&apos;ll
        sort it out straight away.
      </p>
      <Link href="/contact" className="btn-gold">
        Contact Us
      </Link>
    </>
  );
}
