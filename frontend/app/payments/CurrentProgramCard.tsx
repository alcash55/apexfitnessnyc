import { labelStyle } from './paymentStyles';

export default function CurrentProgramCard({
  offeringName,
}: {
  offeringName: string | null;
}): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '2rem 2.5rem',
        marginBottom: '3rem',
      }}
    >
      <h3 style={{ ...labelStyle, marginBottom: '0.75rem' }}>Current Program</h3>
      <p style={{ color: 'var(--cream)', fontSize: '1.1rem' }}>
        {offeringName ?? 'No active program on file.'}
      </p>
    </div>
  );
}
