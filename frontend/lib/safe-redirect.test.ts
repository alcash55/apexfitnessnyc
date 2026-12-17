import { describe, expect, it } from 'vitest';
import { safeNextPath } from './safe-redirect';

describe('safeNextPath', () => {
  it.each([
    ['/dashboard', '/dashboard'],
    ['/account/set-password', '/account/set-password'],
    ['/library?week=2#day-3', '/library?week=2#day-3'],
  ])('keeps internal path %s', (input, expected) => {
    expect(safeNextPath(input, '/dashboard')).toBe(expected);
  });

  it.each([
    ['external URL', 'https://evil.example/phish'],
    ['protocol-relative URL', '//evil.example'],
    ['backslash host', '/\\evil.example'],
    ['tab-smuggled host', '/\t/evil.example'],
    ['javascript URL', 'javascript:alert(1)'],
    ['relative path', 'dashboard'],
    ['empty string', ''],
    ['missing value', null],
    ['undefined', undefined],
  ])('falls back on %s', (_label, input) => {
    expect(safeNextPath(input, '/dashboard')).toBe('/dashboard');
  });
});
