import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table';
import type { Exercise } from '@/lib/exercises';
import ExerciseRow from './ExerciseRow';

interface ExerciseTableProps {
  exercises: Exercise[];
  openId: string | null;
  onToggle: (id: string) => void;
}

const COLUMNS = ['Exercise', 'Body part', 'Target', 'Category', 'Movement pattern', 'Equipment'];

export default function ExerciseTable({
  exercises,
  openId,
  onToggle,
}: ExerciseTableProps): React.JSX.Element {
  return (
    <div className="overflow-x-auto [border:1px_solid_var(--border)]">
      <Table
        unstyled
        className="w-full min-w-[760px] border-collapse text-[0.9rem] [&_th]:text-left [&_th]:py-[0.7rem] [&_th]:px-[0.9rem] [&_th]:[border-bottom:1px_solid_var(--border)] [&_th]:align-top [&_th]:font-condensed [&_th]:font-bold [&_th]:text-[0.75rem] [&_th]:tracking-button [&_th]:uppercase [&_th]:text-muted [&_th]:bg-charcoal [&_th]:whitespace-nowrap [&_td]:text-left [&_td]:py-[0.7rem] [&_td]:px-[0.9rem] [&_td]:[border-bottom:1px_solid_var(--border)] [&_td]:align-top"
      >
        <TableHeader unstyled>
          <TableRow unstyled>
            {COLUMNS.map((column) => (
              <TableHead unstyled key={column}>
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody unstyled>
          {exercises.map((e) => (
            <ExerciseRow
              key={e.id}
              exercise={e}
              isOpen={openId === e.id}
              onToggle={() => onToggle(e.id)}
            />
          ))}
        </TableBody>
      </Table>
      {exercises.length === 0 && (
        <div className="py-10 px-4 text-center text-muted">
          No exercises match these filters. Clear a filter or try a shorter search.
        </div>
      )}
    </div>
  );
}
