import type { CSSProperties } from 'react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { formatDollars } from '@/lib/plans';
import { labelStyle, subheadingStyle } from './paymentStyles';

export interface PaymentRow {
  id: string;
  payment_date: string;
  amount_cents: number;
  note: string | null;
}

const headStyle: CSSProperties = { textAlign: 'left', padding: '1rem', ...labelStyle };
const rowBorder = { borderBottom: '1px solid var(--border)' };

function HistoryRow({ row }: { row: PaymentRow }): React.JSX.Element {
  return (
    <TableRow unstyled style={rowBorder}>
      <TableCell unstyled style={{ padding: '1rem', color: 'var(--cream)', fontSize: '0.9rem' }}>
        {row.payment_date}
      </TableCell>
      <TableCell unstyled style={{ padding: '1rem', color: 'var(--cream)', fontSize: '0.9rem' }}>
        ${formatDollars(row.amount_cents)}
      </TableCell>
      <TableCell unstyled style={{ padding: '1rem', color: 'var(--muted)', fontSize: '0.9rem' }}>
        {row.note ?? '—'}
      </TableCell>
    </TableRow>
  );
}

function HistoryTable({ rows }: { rows: PaymentRow[] }): React.JSX.Element {
  return (
    <div style={{ border: '1px solid var(--border)', overflowX: 'auto' }}>
      <Table unstyled style={{ width: '100%', borderCollapse: 'collapse' }}>
        <TableHeader unstyled>
          <TableRow unstyled style={rowBorder}>
            <TableHead unstyled style={headStyle}>
              Date
            </TableHead>
            <TableHead unstyled style={headStyle}>
              Amount
            </TableHead>
            <TableHead unstyled style={headStyle}>
              Note
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody unstyled>
          {rows.map((row) => (
            <HistoryRow key={row.id} row={row} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function PaymentHistory({ rows }: { rows: PaymentRow[] }): React.JSX.Element {
  return (
    <div>
      <h3 style={subheadingStyle}>Payment History</h3>
      {rows.length === 0 ? (
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>No payments on file yet.</p>
      ) : (
        <HistoryTable rows={rows} />
      )}
    </div>
  );
}
