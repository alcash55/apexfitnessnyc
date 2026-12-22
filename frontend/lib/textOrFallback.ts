/**
 * Returns `value`, or `fallback` when it is empty, null or undefined.
 *
 * Not `??`: form fields and env vars arrive as '' when blank, and a blank
 * value must fall back the same as a missing one.
 */
export function textOrFallback<T extends string | null>(
  value: string | null | undefined,
  fallback: T,
): string | T {
  if (!value) return fallback;
  return value;
}
