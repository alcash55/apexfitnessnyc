import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/createServerSupabaseClient';

export const dynamic = 'force-dynamic';

/**
 * Exchanges the `code` param from an invite/password-recovery email link for
 * a session, then redirects to `next` (typically /account/set-password).
 * Without this route, clicking an invite or "forgot password" link leaves
 * the visitor with a code in the URL and no session — required for the
 * admin-invite flow to work at all.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/account/set-password';

  if (code) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
