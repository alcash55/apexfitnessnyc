import { TableRow, TableCell } from '@/components/ui/table';
import { relationName } from '@/lib/relationName';
import HistorySection from './HistorySection';
import { fmtDate } from './fmtDate';
import type { OfferingHistory } from './types';

export default function OfferingHistorySection({
  offerings,
}: {
  offerings: OfferingHistory[];
}): React.JSX.Element {
  return (
    <HistorySection
      title="Offering History"
      emptyText="No offerings on record."
      isEmpty={offerings.length === 0}
      columns={['Offering', 'Start', 'End']}
    >
      {offerings.map((o) => (
        <TableRow unstyled key={o.id}>
          <TableCell unstyled>{relationName(o.offerings) ?? '—'}</TableCell>
          <TableCell unstyled>{fmtDate(o.start_date)}</TableCell>
          <TableCell unstyled>{o.end_date ? fmtDate(o.end_date) : 'Active'}</TableCell>
        </TableRow>
      ))}
    </HistorySection>
  );
}
