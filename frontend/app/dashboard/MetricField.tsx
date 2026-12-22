export default function MetricField({
  label,
  value,
}: {
  label: string;
  value: string | number | null;
}): React.JSX.Element {
  return (
    <div>
      <div
        style={{
          color: 'var(--muted)',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </div>
      <div style={{ color: 'var(--cream)', fontSize: '1.1rem' }}>{value}</div>
    </div>
  );
}
