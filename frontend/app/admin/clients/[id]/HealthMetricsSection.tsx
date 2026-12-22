import { TableRow, TableCell } from '@/components/ui/table';
import HistorySection from './HistorySection';
import { fmtDate } from './fmtDate';
import type { HealthMetric } from './types';

export default function HealthMetricsSection({
  metrics,
}: {
  metrics: HealthMetric[];
}): React.JSX.Element {
  return (
    <HistorySection
      title="Health Metrics"
      emptyText="No health metrics on record."
      isEmpty={metrics.length === 0}
      columns={['Date', 'Weight', 'Body Fat %', 'Testosterone', 'Blood O2', 'Dietary Restrictions']}
    >
      {metrics.map((m) => (
        <TableRow unstyled key={m.id}>
          <TableCell unstyled>{fmtDate(m.recorded_date)}</TableCell>
          <TableCell unstyled>{m.weight ?? '—'}</TableCell>
          <TableCell unstyled>{m.body_fat_percent ?? '—'}</TableCell>
          <TableCell unstyled>{m.testosterone_level ?? '—'}</TableCell>
          <TableCell unstyled>{m.blood_oxygenation ?? '—'}</TableCell>
          <TableCell unstyled>{m.dietary_restrictions ?? '—'}</TableCell>
        </TableRow>
      ))}
    </HistorySection>
  );
}
