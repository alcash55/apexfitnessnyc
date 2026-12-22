import { cardStyle } from './dashboardStyles';
import EmptyState from './EmptyState';
import HealthMetricCard from './HealthMetricCard';
import SectionHeading from './SectionHeading';
import type { HealthMetricRow } from './types';

export default function HealthMetricsSection({
  metrics,
}: {
  metrics: HealthMetricRow[];
}): React.JSX.Element {
  return (
    <section style={{ marginTop: '2.5rem' }}>
      <SectionHeading label="Progress" title="Recent Health Metrics" />
      {metrics.length === 0 ? (
        <div style={cardStyle}>
          <EmptyState text="No health metrics recorded yet." />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {metrics.map((m) => (
            <HealthMetricCard key={m.id} metric={m} />
          ))}
        </div>
      )}
    </section>
  );
}
