import type { CSSProperties } from 'react';
import { TableHeader, TableRow, TableHead } from '@/components/ui/table';

const HEAD_BASE: CSSProperties = {
  padding: '1rem 1.5rem',
  fontSize: '0.8rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
};

export default function CompareTableHeader(): React.JSX.Element {
  return (
    <TableHeader unstyled>
      <TableRow unstyled>
        <TableHead
          unstyled
          style={{
            ...HEAD_BASE,
            textAlign: 'left',
            color: 'var(--muted)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          Feature
        </TableHead>
        <TableHead
          unstyled
          style={{
            ...HEAD_BASE,
            textAlign: 'center',
            color: 'var(--gold)',
            borderBottom: '2px solid var(--gold)',
            background: 'var(--gold-dim)',
          }}
        >
          APEX Health
        </TableHead>
        <TableHead
          unstyled
          style={{
            ...HEAD_BASE,
            textAlign: 'center',
            color: 'var(--muted)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          Competitors
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
