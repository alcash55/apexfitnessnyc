import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Ends this browser's session and returns home.
 *
 * Local scope revokes only this device's refresh token, so signing out on a
 * gym tablet leaves a client's phone signed in. Supabase treats an already
 * expired session as signed out and clears the cookies. Other failures, such
 * as Auth being unreachable, keep the session: the redirect then lands on a
 * page that still shows the Logout button, which is the truth.
 *
 * The 303 makes the browser follow with GET instead of re-sending the POST.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: 'local' });

  if (error) {
    console.error('[auth/logout] signOut failed:', error.message);
  }

  const response = NextResponse.redirect(new URL('/', request.url), 303);
  response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0');
  return response;
}
