import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseAuthConfig } from '@/lib/supabase/config';

/**
 * Refreshes the Supabase session cookies for one request, from proxy.ts.
 *
 * When the access token has expired, getClaims() refreshes it and Supabase
 * calls setAll with new cookies plus no-store cache headers. Both go on the
 * returned response; proxy.ts copies them onto any redirect it makes instead.
 *
 * The claims are a signed snapshot from token issue time. They are fine for
 * routing, but pages and APIs still check current access before reading data.
 *
 * @param request - Incoming request whose session is being refreshed.
 * @returns The pass-through response carrying refresh state, and the claims or null.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const config = getSupabaseAuthConfig();
  if (!config) {
    console.error(
      '[proxy] NEXT_PUBLIC_SUPABASE_URL/ANON_KEY unset; treating request as signed out.',
    );
    return { response, claims: null };
  }

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // getClaims() verifies the JWT (rather than trusting an unread cookie
  // value) and returns the full claim set, including is_admin/client_id
  // from the Custom Access Token Hook — getUser() would NOT expose those,
  // since custom hook claims are sibling top-level JWT claims, not mirrored
  // into user.app_metadata.
  const { data } = await supabase.auth.getClaims();

  return { response, claims: data?.claims ?? null };
}
