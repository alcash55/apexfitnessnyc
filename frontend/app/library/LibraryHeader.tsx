import type { FilterCounts } from './exerciseFilters';

export default function LibraryHeader({
  total,
  counts,
}: {
  total: number;
  counts: FilterCounts;
}): React.JSX.Element {
  return (
    <header>
      <div className="section-label">Members only</div>
      <h1 className="section-h2">Exercise Library</h1>
      <p className="section-sub">
        Every exercise in the APEX catalog, sorted by body part, workout category and movement
        pattern. Pick a movement pattern or use the filters, then open any exercise to read its
        instructions.
      </p>
      <div className="flex flex-wrap gap-[0.5rem_1.5rem] mt-5 font-condensed text-[0.95rem] tracking-[0.1em] uppercase text-muted [&_b]:font-display [&_b]:font-normal [&_b]:text-[1.7rem] [&_b]:text-cream [&_b]:mr-[0.4rem] [&_b]:tabular-nums">
        <span>
          <b>{total.toLocaleString()}</b>exercises
        </span>
        <span>
          <b>{counts.bodyPart.size}</b>body parts
        </span>
        <span>
          <b>{counts.category.size}</b>categories
        </span>
        <span>
          <b>{counts.pattern.size}</b>movement patterns
        </span>
      </div>
    </header>
  );
}
