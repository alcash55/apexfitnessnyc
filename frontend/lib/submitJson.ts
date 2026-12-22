import { isJsonRecord, type JsonBody, type JsonValue } from '@/lib/readJsonBody';
import { textOrFallback } from '@/lib/textOrFallback';

export interface SubmitResult {
  /** True only when the response was 2xx and the body carried `success: true`. */
  ok: boolean;
  /** User-facing error text. Empty string when `ok` is true. */
  message: string;
  fieldErrors: Record<string, string>;
  data: JsonBody;
}

const GENERIC_ERROR = 'Something went wrong. Please try again.';
const NETWORK_ERROR = 'We could not reach the server. Check your connection and try again.';

export function stringField(body: JsonBody, key: string): string | undefined {
  const value = body[key];
  return typeof value === 'string' ? value : undefined;
}

function parseFieldErrors(value: JsonValue | undefined): Record<string, string> {
  const errors: Record<string, string> = {};
  if (value === undefined || !isJsonRecord(value)) return errors;
  for (const [key, text] of Object.entries(value)) {
    if (typeof text === 'string') errors[key] = text;
  }
  return errors;
}

export async function readBody(response: Response): Promise<JsonBody> {
  const parsed: JsonValue = await response.json().catch(() => ({}));
  return isJsonRecord(parsed) ? parsed : {};
}

/**
 * POSTs JSON from a client form and folds the repeated response handling
 * (parse, success check, error text, field errors, network failure) into one
 * result. Never throws.
 */
export async function submitJson(url: string, body?: JsonValue): Promise<SubmitResult> {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await readBody(response);

    if (response.ok && data.success) {
      return { ok: true, message: '', fieldErrors: {}, data };
    }
    const message = textOrFallback(stringField(data, 'error'), GENERIC_ERROR);
    return { ok: false, message, fieldErrors: parseFieldErrors(data.fieldErrors), data };
  } catch {
    return { ok: false, message: NETWORK_ERROR, fieldErrors: {}, data: {} };
  }
}
