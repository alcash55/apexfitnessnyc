import { Card } from '@/components/ui/card';

const METRICS = [
  { label: '90-Day Completion Rate', val: '97%', sub: 'Industry Average 22%' },
  { label: 'Member Satisfaction (NPS)', val: '94%', sub: '' },
  { label: 'Avg. Fat Loss — 90 Days', val: '22 lbs', sub: 'NYC Gym Average 6 lbs' },
  { label: 'Testosterone Improvement', val: '+34%', sub: '' },
  { label: 'Members Who Renew', val: '89%', sub: '' },
  { label: 'Recommend to a Friend', val: '96%', sub: '' },
];

type Metric = (typeof METRICS)[number];

function MetricCard({ metric }: { metric: Metric }): React.JSX.Element {
  return (
    <Card
      unstyled

      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        padding: '1.75rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.2rem',
          color: 'var(--gold)',
          lineHeight: 1,
        }}
      >
        {metric.val}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--cream)',
          fontSize: '0.82rem',
          margin: '0.5rem 0 0.25rem',
        }}
      >
        {metric.label}
      </div>
      {metric.sub && <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{metric.sub}</div>}
    </Card>
  );
}

export default function MetricsGrid(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1.5rem',
        marginTop: '2rem',
      }}
    >
      {METRICS.map((m, i) => (
        <MetricCard key={i} metric={m} />
      ))}
    </div>
  );
}
