import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GET } from './route';

const verifyOtp = vi.fn();
const exchangeCodeForSession = vi.fn();

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { verifyOtp, exchangeCodeForSession } }),
}));

function callback(query: string) {
  return GET(new NextRequest(`http://localhost:3000/auth/callback?${query}`));
}

describe('GET /auth/callback', () => {
  beforeEach(() => {
    verifyOtp.mockReset().mockResolvedValue({ error: null });
    exchangeCodeForSession.mockReset().mockResolvedValue({ error: null });
  });

  it('verifies an invite token_hash and redirects to next', async () => {
    const res = await callback('token_hash=abc&type=invite&next=/account/set-password');

    expect(verifyOtp).toHaveBeenCalledWith({ token_hash: 'abc', type: 'invite' });
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost:3000/account/set-password');
    expect(res.headers.get('cache-control')).toContain('no-store');
  });

  it('verifies a recovery token_hash', async () => {
    const res = await callback('token_hash=abc&type=recovery');

    expect(verifyOtp).toHaveBeenCalledWith({ token_hash: 'abc', type: 'recovery' });
    expect(res.headers.get('location')).toBe('http://localhost:3000/account/set-password');
  });

  it.each(['signup', 'email_change', 'magiclink', ''])(
    'rejects OTP type %j without calling Supabase',
    async (type) => {
      const res = await callback(`token_hash=abc&type=${type}`);

      expect(verifyOtp).not.toHaveBeenCalled();
      expect(res.headers.get('location')).toBe('http://localhost:3000/login?error=link_invalid');
    },
  );

  it('sends an expired or reused token to login', async () => {
    verifyOtp.mockResolvedValue({ error: { message: 'Token has expired or is invalid' } });

    const res = await callback('token_hash=abc&type=recovery');

    expect(res.headers.get('location')).toBe('http://localhost:3000/login?error=link_invalid');
  });

  it('exchanges a PKCE code', async () => {
    const res = await callback('code=xyz&next=/dashboard');

    expect(exchangeCodeForSession).toHaveBeenCalledWith('xyz');
    expect(res.headers.get('location')).toBe('http://localhost:3000/dashboard');
  });

  it('sends a code from another browser to login', async () => {
    exchangeCodeForSession.mockResolvedValue({ error: { message: 'code verifier missing' } });

    const res = await callback('code=xyz');

    expect(res.headers.get('location')).toBe('http://localhost:3000/login?error=link_invalid');
  });

  it('ignores an external next after a valid link', async () => {
    const res = await callback('token_hash=abc&type=invite&next=//evil.example');

    expect(res.headers.get('location')).toBe('http://localhost:3000/account/set-password');
  });

  it('fails with no token or code', async () => {
    const res = await callback('next=/dashboard');

    expect(res.headers.get('location')).toBe('http://localhost:3000/login?error=link_invalid');
  });
});
