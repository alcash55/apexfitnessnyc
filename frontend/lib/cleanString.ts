import type { JsonValue } from '@/lib/readJsonBody';

/** Trims a request-body field and caps its length. Non-strings read as ''. */
export function cleanString(value: JsonValue | undefined, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}
