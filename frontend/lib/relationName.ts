export type NameRelation = { name: string } | { name: string }[] | null;

/**
 * Reads `name` from an embedded PostgREST relation. A to-one embed arrives as
 * an object, but the untyped Supabase client infers an array, so accept both.
 */
export function relationName(relation: NameRelation | undefined): string | null {
  if (Array.isArray(relation)) return relation.length > 0 ? relation[0].name : null;
  return relation?.name ?? null;
}
