import type { CSSProperties } from 'react';
import { formatJsonbEntries } from './format';
import type { JsonValue } from '@/lib/readJsonBody';

const LABEL_STYLE: CSSProperties = {
  color: 'var(--muted)',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '0.5rem',
};

export default function MetricSection({
  label,
  value,
}: {
  label: string;
  value: JsonValue | null;
}): React.JSX.Element | null {
  const entries = formatJsonbEntries(value);
  if (entries.length === 0) return null;

  return (
    <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
      <div style={LABEL_STYLE}>{label}</div>
      <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem' }}>
        {entries.map((e) => (
          <li key={e.label} style={{ color: 'var(--cream)', fontSize: '0.9rem' }}>
            <span style={{ color: 'var(--muted)' }}>{e.label}:</span> {e.value}
          </li>
        ))}
      </ul>
    </div>
  );
}
