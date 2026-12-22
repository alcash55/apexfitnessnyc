export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type JsonBody = { [key: string]: JsonValue | undefined };

export function isJsonRecord(value: JsonValue): value is { [key: string]: JsonValue } {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Parses a request body as JSON. Returns null when the body is not valid JSON
 * or is the literal `null`, so a route can answer 400 instead of throwing.
 * Other JSON that is not an object (numbers, strings, arrays) reads as an empty
 * body: every field lookup on it is undefined, which the routes already
 * reject as a missing field.
 */
export async function readJsonBody(request: Request): Promise<JsonBody | null> {
  let parsed: JsonValue;
  try {
    parsed = await request.json();
  } catch {
    return null;
  }
  if (parsed === null) return null;
  return isJsonRecord(parsed) ? parsed : {};
}
