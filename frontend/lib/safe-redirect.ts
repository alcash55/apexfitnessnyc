const PLACEHOLDER_ORIGIN = 'http://internal.invalid';

/**
 * Returns `next` only when it names a path on this site, else `fallback`.
 *
 * `next` comes from the query string, so anyone can send a victim a login link
 * that would bounce them to another site after they sign in. Parsing against a
 * placeholder origin catches the tricks a prefix check misses: `//host`,
 * `/\host` and control characters browsers strip before resolving.
 */
export function safeNextPath(next: string | null | undefined, fallback: string): string {
  if (!next || !next.startsWith('/')) return fallback;

  let url: URL;
  try {
    url = new URL(next, PLACEHOLDER_ORIGIN);
  } catch {
    return fallback;
  }

  if (url.origin !== PLACEHOLDER_ORIGIN) return fallback;
  return `${url.pathname}${url.search}${url.hash}`;
}
