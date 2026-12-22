'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import type { Exercise } from '@/lib/exercises';
import ExerciseTable from './ExerciseTable';
import FilterBar from './FilterBar';
import LibraryHeader from './LibraryHeader';
import PatternBoard from './PatternBoard';
import { NO_FILTERS, countFilters, filterExercises, type Filters } from './exerciseFilters';

function ResultsSummary({ shown, total }: { shown: number; total: number }): React.JSX.Element {
  return (
    <div className="flex flex-wrap justify-between gap-2 my-3 mx-[0.15rem] text-muted text-[0.85rem] tabular-nums [&_strong]:text-cream">
      <span>
        <strong>{shown.toLocaleString()}</strong> of {total.toLocaleString()} exercises
      </span>
      <span>Select a row to see instructions</span>
    </div>
  );
}

export default function ExerciseLibrary({
  exercises,
  patternDescriptions,
}: {
  exercises: Exercise[];
  patternDescriptions: Record<string, string>;
}): React.JSX.Element {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => countFilters(exercises), [exercises]);
  const visible = useMemo(
    () => filterExercises(exercises, { filters, query: deferredQuery }),
    [exercises, filters, deferredQuery],
  );

  const setFilter = (key: keyof Filters, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  return (
    <div className="grid grid-cols-[minmax(0,_1fr)] gap-10">
      <LibraryHeader total={exercises.length} counts={counts} />

      <PatternBoard
        selected={filters.pattern}
        counts={counts.pattern}
        descriptions={patternDescriptions}
        onSelect={(pattern) => setFilter('pattern', pattern)}
      />

      <section aria-label="Exercises">
        <FilterBar
          query={query}
          filters={filters}
          counts={counts}
          onQueryChange={setQuery}
          onFilterChange={setFilter}
          onClear={() => {
            setFilters(NO_FILTERS);
            setQuery('');
          }}
        />

        <ResultsSummary shown={visible.length} total={exercises.length} />

        <ExerciseTable
          exercises={visible}
          openId={openId}
          onToggle={(id) => setOpenId(openId === id ? null : id)}
        />
      </section>
    </div>
  );
}
