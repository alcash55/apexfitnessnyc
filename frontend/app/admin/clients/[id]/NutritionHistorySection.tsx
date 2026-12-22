import { TableRow, TableCell } from '@/components/ui/table';
import { relationName } from '@/lib/relationName';
import HistorySection from './HistorySection';
import { fmtDate } from './fmtDate';
import type { NutritionHistory } from './types';

export default function NutritionHistorySection({
  nutritionPlans,
}: {
  nutritionPlans: NutritionHistory[];
}): React.JSX.Element {
  return (
    <HistorySection
      title="Nutrition Plan History"
      emptyText="No nutrition plans on record."
      isEmpty={nutritionPlans.length === 0}
      columns={['Plan', 'Start', 'End']}
    >
      {nutritionPlans.map((n) => (
        <TableRow unstyled key={n.id}>
          <TableCell unstyled>{relationName(n.nutrition_plans) ?? '—'}</TableCell>
          <TableCell unstyled>{fmtDate(n.start_date)}</TableCell>
          <TableCell unstyled>{n.end_date ? fmtDate(n.end_date) : 'Active'}</TableCell>
        </TableRow>
      ))}
    </HistorySection>
  );
}
