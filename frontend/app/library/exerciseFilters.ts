import type { Exercise } from '@/lib/exercises';

export type Filters = { pattern: string; bodyPart: string; category: string; equipment: string };
export const NO_FILTERS: Filters = { pattern: '', bodyPart: '', category: '', equipment: '' };

export type SelectFilterKey = Exclude<keyof Filters, 'pattern'>;

export interface FilterCounts {
  pattern: Map<string, number>;
  bodyPart: Map<string, number>;
  category: Map<string, number>;
  equipment: Map<string, number>;
}

function countBy(list: Exercise[], key: (e: Exercise) => string | null): Map<string, number> {
  const counts = new Map<string, number>();
  for (const e of list) {
    const k = key(e);
    if (k) counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return counts;
}

export function countFilters(exercises: Exercise[]): FilterCounts {
  return {
    pattern: countBy(exercises, (e) => e.pattern),
    bodyPart: countBy(exercises, (e) => e.bodyPart),
    category: countBy(exercises, (e) => e.category),
    equipment: countBy(exercises, (e) => e.equipment),
  };
}

function matchesFilters(e: Exercise, filters: Filters): boolean {
  return (
    (!filters.pattern || e.pattern === filters.pattern) &&
    (!filters.bodyPart || e.bodyPart === filters.bodyPart) &&
    (!filters.category || e.category === filters.category) &&
    (!filters.equipment || e.equipment === filters.equipment)
  );
}

function matchesQuery(e: Exercise, query: string): boolean {
  return !query || e.name.toLowerCase().includes(query) || e.target.toLowerCase().includes(query);
}

export function filterExercises(
  exercises: Exercise[],
  criteria: { filters: Filters; query: string },
): Exercise[] {
  const query = criteria.query.trim().toLowerCase();
  return exercises.filter((e) => matchesFilters(e, criteria.filters) && matchesQuery(e, query));
}
