import { Table, TableRow, TableBody, TableCell } from '@/components/ui/table';
import CompareTableHeader from '@/app/home/CompareTableHeader';

const COMPARE = [
  {
    feature: 'Target Demographic',
    apex: 'Men 40+',
    competitors: '"Everyone" — No Age-Specific Programming',
  },
  {
    feature: 'Periodization',
    apex: '4-Week Phase Adapted',
    competitors: 'Randomized Workouts or Basic Linear Progression',
  },
  {
    feature: 'Joint & CNS Focus',
    apex: 'Mandatory Recovery & Mobility',
    competitors: 'High-Impact Only, or Varies Heavily by Trainer',
  },
  {
    feature: 'Hormone Optimization',
    apex: 'Science-backed Protocols',
    competitors: 'Ignored or Misunderstood',
  },
  {
    feature: 'Nutrition & Meal Tracking',
    apex: 'Included — Macro Tracking Dashboard',
    competitors: 'Not Included',
  },
  { feature: 'Weekly Progress Check-ins', apex: 'Included', competitors: 'Not Included' },
  { feature: 'Community Access', apex: 'Included', competitors: 'Not Included' },
];

function CompareRow({ row }: { row: (typeof COMPARE)[number] }): React.JSX.Element {
  return (
    <TableRow unstyled style={{ borderBottom: '1px solid var(--border)' }}>
      <TableCell
        unstyled
        style={{ padding: '1rem 1.5rem', color: 'var(--cream)', fontSize: '0.9rem' }}
      >
        {row.feature}
      </TableCell>
      <TableCell
        unstyled
        style={{
          padding: '1rem 1.5rem',
          textAlign: 'center',
          color: 'var(--gold)',
          fontSize: '0.88rem',
          fontWeight: 700,
          background: 'var(--gold-dim)',
        }}
      >
        {row.apex}
      </TableCell>
      <TableCell
        unstyled
        style={{
          padding: '1rem 1.5rem',
          textAlign: 'center',
          color: 'var(--muted)',
          fontSize: '0.88rem',
        }}
      >
        {row.competitors}
      </TableCell>
    </TableRow>
  );
}

export default function CompareTable(): React.JSX.Element {
  return (
    <div style={{ overflowX: 'auto' }}>
      <Table
        unstyled
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: 'var(--font-condensed)',
        }}
      >
        <CompareTableHeader />
        <TableBody unstyled>
          {COMPARE.map((row, i) => (
            <CompareRow key={i} row={row} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
