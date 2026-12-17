import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

const signOut = vi.fn();

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { signOut } }),
}));

function logout() {
  return POST(new NextRequest('http://localhost:3000/api/auth/logout', { method: 'POST' }));
}

describe('POST /api/auth/logout', () => {
  beforeEach(() => {
    signOut.mockReset().mockResolvedValue({ error: null });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('signs out this device only and redirects home with 303', async () => {
    const res = await logout();

    expect(signOut).toHaveBeenCalledWith({ scope: 'local' });
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost:3000/');
    expect(res.headers.get('cache-control')).toContain('no-store');
  });

  it('logs a failed sign-out and still redirects', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    signOut.mockResolvedValue({ error: { message: 'network down' } });

    const res = await logout();

    expect(consoleError).toHaveBeenCalledWith('[auth/logout] signOut failed:', 'network down');
    expect(res.status).toBe(303);
  });
});
