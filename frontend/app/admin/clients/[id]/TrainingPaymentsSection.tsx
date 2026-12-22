import { TableRow, TableCell } from '@/components/ui/table';
import { formatDollars } from '@/lib/plans';
import HistorySection from './HistorySection';
import { fmtDate } from './fmtDate';
import type { Payment } from './types';

export default function TrainingPaymentsSection({
  payments,
}: {
  payments: Payment[];
}): React.JSX.Element {
  return (
    <HistorySection
      title="Training Payments"
      emptyText="No payments on record."
      isEmpty={payments.length === 0}
      columns={['Date', 'Amount', 'Note']}
    >
      {payments.map((p) => (
        <TableRow unstyled key={p.id}>
          <TableCell unstyled>{fmtDate(p.payment_date)}</TableCell>
          <TableCell unstyled>${formatDollars(p.amount_cents)}</TableCell>
          <TableCell unstyled>{p.note ?? '—'}</TableCell>
        </TableRow>
      ))}
    </HistorySection>
  );
}
