import { cardStyle } from './dashboardStyles';
import { formatDate } from './format';
import MetricField from './MetricField';
import MetricSection from './MetricSection';
import type { HealthMetricRow } from './types';

export default function HealthMetricCard({
  metric,
}: {
  metric: HealthMetricRow;
}): React.JSX.Element {
  const plainFields: [string, string | number | null][] = [
    ['Weight', metric.weight],
    ['Body Fat %', metric.body_fat_percent],
    ['Testosterone', metric.testosterone_level],
    ['Blood Oxygenation', metric.blood_oxygenation],
  ];

  return (
    <div style={cardStyle}>
      <p
        style={{
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
        }}
      >
        {formatDate(metric.recorded_date)}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          marginBottom: metric.dietary_restrictions ? '1rem' : 0,
        }}
      >
        {plainFields
          .filter(([, value]) => value !== null && value !== undefined)
          .map(([label, value]) => (
            <MetricField key={label} label={label} value={value} />
          ))}
      </div>

      {metric.dietary_restrictions && (
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Dietary restrictions: {metric.dietary_restrictions}
        </p>
      )}

      <MetricSection label="Macros" value={metric.macros} />
      <MetricSection label="Endurance" value={metric.endurance} />
      <MetricSection label="One-Rep Max" value={metric.one_rep_max} />
    </div>
  );
}
