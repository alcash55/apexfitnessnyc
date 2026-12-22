interface PaymentsStatusBannerProps {
  paid: string | undefined;
  checkout: string | undefined;
}

function Banner({ color, children }: { color: string; children: string }): React.JSX.Element {
  return (
    <p
      role="status"
      style={{ textAlign: 'center', marginBottom: '2rem', color, fontSize: '0.9rem' }}
    >
      {children}
    </p>
  );
}

export default function PaymentsStatusBanner({
  paid,
  checkout,
}: PaymentsStatusBannerProps): React.JSX.Element {
  return (
    <>
      {paid === '1' && (
        <Banner color="var(--color-success)">
          Payment received. Thank you — a receipt is on its way to your email.
        </Banner>
      )}
      {checkout === 'cancelled' && (
        <Banner color="var(--muted)">Checkout cancelled. Nothing was charged.</Banner>
      )}
    </>
  );
}
