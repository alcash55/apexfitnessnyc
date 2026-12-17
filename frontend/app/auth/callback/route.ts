import { NextRequest, NextResponse } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { safeNextPath } from '@/lib/safe-redirect';

export const dynamic = 'force-dynamic';

// Only the email links this app sends. Signup confirmation and email change
// are off: accounts are invite-only.
const ALLOWED_OTP_TYPES: readonly EmailOtpType[] = ['invite', 'recovery'];

function isAllowedOtpType(value: string | null): value is EmailOtpType {
  return ALLOWED_OTP_TYPES.includes(value as EmailOtpType);
}

// The session cookies on this response belong to one person. Keep shared
// caches from storing it.
function noStore(response: NextResponse) {
  response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0');
  return response;
}

/**
 * Turns an emailed link into a session, then sends the user on.
 *
 * Invite and recovery emails link here with `token_hash` and `type`. That
 * verifies server-side and works in any browser. A `code` arrives when a
 * PKCE flow started in this browser, such as a reset requested from the login
 * form before the email templates moved to token_hash. Its verifier cookie
 * only exists in the browser that asked, so a code opened elsewhere fails.
 *
 * Cookies written through `createClient()` attach to the returned response.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const next = safeNextPath(searchParams.get('next'), '/account/set-password');
  const failed = noStore(NextResponse.redirect(`${origin}/login?error=link_invalid`, 303));

  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const code = searchParams.get('code');

  const supabase = await createClient();

  if (tokenHash) {
    if (!isAllowedOtpType(type)) return failed;
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (error) return failed;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return failed;
  } else {
    return failed;
  }

  return noStore(NextResponse.redirect(`${origin}${next}`, 303));
}
