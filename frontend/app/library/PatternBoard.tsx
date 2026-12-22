import { Button } from '@/components/ui/button';

/** Display grouping for the movement-pattern board; every pattern appears once. */
const PATTERN_FAMILIES: { name: string; patterns: string[] }[] = [
  {
    name: 'Push & pull',
    patterns: ['Horizontal Push', 'Vertical Push', 'Horizontal Pull', 'Vertical Pull'],
  },
  { name: 'Lower body', patterns: ['Squat', 'Hinge', 'Lunge', 'Carry'] },
  { name: 'Core', patterns: ['Core Flexion', 'Core Stability', 'Rotation'] },
  { name: 'Accessory & conditioning', patterns: ['Isolation', 'Power', 'Cardio', 'Mobility'] },
];

interface PatternBoardProps {
  selected: string;
  counts: Map<string, number>;
  descriptions: Record<string, string>;
  onSelect: (pattern: string) => void;
}

interface PatternButtonProps {
  pattern: string;
  selected: boolean;
  count: number;
  onSelect: () => void;
}

function PatternButton({
  pattern,
  selected,
  count,
  onSelect,
}: PatternButtonProps): React.JSX.Element {
  return (
    <Button
      variant="unstyled"
      type="button"
      className="group/pattern grid grid-cols-[1fr_auto] items-baseline gap-3 w-full py-[0.55rem] px-3 text-left [background:transparent] [border:1px_solid_transparent] text-text text-[0.9rem] [transition:background_0.15s,_border-color_0.15s] [&:hover]:bg-charcoal [&[aria-pressed=true]]:bg-gold-dim [&[aria-pressed=true]]:[border-color:rgba(200,_168,_75,_0.45)] [&[aria-pressed=true]]:text-cream focus-visible:[outline:2px_solid_var(--gold)] focus-visible:outline-offset-[2px] motion-reduce:[transition:none]"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span>{pattern}</span>
      <span className="font-display text-[1.3rem] text-muted tabular-nums group-aria-pressed/pattern:text-gold">
        {count}
      </span>
    </Button>
  );
}

export default function PatternBoard({
  selected,
  counts,
  descriptions,
  onSelect,
}: PatternBoardProps): React.JSX.Element {
  return (
    <section aria-labelledby="patterns-heading">
      <h2
        id="patterns-heading"
        className="font-condensed font-bold text-[0.85rem] tracking-[0.18em] uppercase text-muted mb-4"
      >
        Movement patterns
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,_minmax(min(240px,_100%),_1fr))] gap-4">
        {PATTERN_FAMILIES.map((family) => (
          <div key={family.name} className="grid gap-[0.35rem] [align-content:start]">
            <div className="font-condensed font-bold text-[0.75rem] tracking-[0.18em] uppercase text-gold pb-2 [border-bottom:1px_solid_var(--border)]">
              {family.name}
            </div>
            {family.patterns.map((p) => (
              <PatternButton
                key={p}
                pattern={p}
                selected={selected === p}
                count={counts.get(p) ?? 0}
                onSelect={() => onSelect(selected === p ? '' : p)}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="min-h-[1.5em] mt-4 text-muted text-[0.9rem]">
        {selected
          ? `${selected}: ${descriptions[selected] ?? ''}`
          : 'Select a pattern to filter the list. Select it again to show all patterns.'}
      </p>
    </section>
  );
}
