import { TableRow, TableCell } from '@/components/ui/table';
import type { Exercise } from '@/lib/exercises';

interface ExerciseRowProps {
  exercise: Exercise;
  isOpen: boolean;
  onToggle: () => void;
}

function toggleOnKey(ev: React.KeyboardEvent, onToggle: () => void): void {
  if (ev.key !== 'Enter' && ev.key !== ' ') return;
  ev.preventDefault();
  onToggle();
}

function ExerciseDetails({ exercise }: { exercise: Exercise }): React.JSX.Element {
  return (
    <TableRow
      unstyled
      className="[&_td]:bg-card [&_td]:p-[1rem_1rem_1.25rem_1.9rem] [&_p]:max-w-[75ch] [&_p]:leading-[1.7] [&_p_+_p]:mt-2"
    >
      <TableCell unstyled colSpan={6}>
        <p>{exercise.instructions ?? <span className="text-muted">No instructions yet.</span>}</p>
        {exercise.secondary.length > 0 && (
          <p>
            <span className="font-condensed font-bold text-[0.75rem] tracking-button uppercase text-gold mr-2">
              Also works
            </span>
            {exercise.secondary.join(', ')}
          </p>
        )}
      </TableCell>
    </TableRow>
  );
}

export default function ExerciseRow({
  exercise: e,
  isOpen,
  onToggle,
}: ExerciseRowProps): React.JSX.Element {
  return (
    <>
      <TableRow
        unstyled
        className="group/exercise focus-visible:[outline:2px_solid_var(--gold)] focus-visible:outline-offset-[2px] cursor-pointer [&:hover_td]:[background:rgba(240,_235,_224,_0.03)]"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={onToggle}
        onKeyDown={(ev) => toggleOnKey(ev, onToggle)}
      >
        <TableCell
          unstyled
          className="text-cream font-medium capitalize before:content-['+'] before:inline-block before:w-4 before:text-gold before:font-bold group-aria-expanded/exercise:before:content-['−']"
        >
          {e.name}
        </TableCell>
        <TableCell unstyled className="capitalize">
          {e.bodyPart}
        </TableCell>
        <TableCell unstyled className="capitalize">
          {e.target}
        </TableCell>
        <TableCell unstyled>{e.category ?? <span className="text-muted">None</span>}</TableCell>
        <TableCell unstyled>
          <span className="inline-block py-[0.2rem] px-[0.55rem] bg-gold-dim text-gold font-condensed font-bold text-[0.8rem] tracking-logo uppercase whitespace-nowrap">
            {e.pattern}
          </span>
        </TableCell>
        <TableCell unstyled className="capitalize">
          {e.equipment}
        </TableCell>
      </TableRow>
      {isOpen && <ExerciseDetails exercise={e} />}
    </>
  );
}
