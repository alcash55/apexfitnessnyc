export default function PaymentsHeader(): React.JSX.Element {
  return (
    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
      <div className="section-label" style={{ justifyContent: 'center' }}>
        Payments
      </div>
      <h2 className="section-h2" style={{ margin: '0.5rem 0' }}>
        Your Account
      </h2>
      <p className="section-sub" style={{ margin: '0 auto', maxWidth: 600 }}>
        Current program, one-time payments, and your full payment history.
      </p>
    </div>
  );
}
