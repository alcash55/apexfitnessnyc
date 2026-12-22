import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { formatDollars } from '@/lib/plans';
import { cardStyle, tdStyle, thStyle } from './dashboardStyles';
import { formatDate } from './format';
import type { PaymentRow } from './types';

export default function PaymentHistoryTable({
  payments,
}: {
  payments: PaymentRow[];
}): React.JSX.Element {
  return (
    <div style={{ ...cardStyle, padding: 0, overflowX: 'auto' }}>
      <Table
        unstyled
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: 'var(--font-condensed)',
        }}
      >
        <TableHeader unstyled>
          <TableRow unstyled>
            <TableHead unstyled style={thStyle}>
              Date
            </TableHead>
            <TableHead unstyled style={thStyle}>
              Amount
            </TableHead>
            <TableHead unstyled style={thStyle}>
              Note
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody unstyled>
          {payments.map((p) => (
            <TableRow unstyled key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <TableCell unstyled style={tdStyle}>
                {formatDate(p.payment_date)}
              </TableCell>
              <TableCell unstyled style={{ ...tdStyle, color: 'var(--gold)', fontWeight: 700 }}>
                ${formatDollars(p.amount_cents)}
              </TableCell>
              <TableCell unstyled style={tdStyle}>
                {p.note ?? '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
