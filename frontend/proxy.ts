import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/proxy';

const PROTECTED_ROUTES = ['/dashboard', '/account', '/payments', '/library'];
const ADMIN_ROUTE = '/admin';

// Session refresh state that must survive a redirect or rewrite.
const SESSION_HEADERS = ['cache-control', 'expires', 'pragma'];

/** `/account` and `/account/password` match `/account`; `/accounting` does not. */
function isUnder(path: string, route: string) {
  return path === route || path.startsWith(`${route}/`);
}

/** Copies refreshed session cookies and their cache headers onto `target`. */
function carrySession(from: NextResponse, target: NextResponse) {
  from.cookies.getAll().forEach((cookie) => target.cookies.set(cookie));
  SESSION_HEADERS.forEach((name) => {
    const value = from.headers.get(name);
    if (value) target.headers.set(name, value);
  });
  return target;
}

/**
 * Early navigation checks: signed-out visitors go to Login, and non-admins get
 * a 404 for /admin. These read the token snapshot, so they only steer
 * navigation. Each page and API still checks access before reading data.
 *
 * API routes are left out of these lists on purpose. They answer with their
 * own 401/403, and the Stripe webhook must stay reachable without cookies.
 */
export async function proxy(request: NextRequest) {
  const { response, claims } = await updateSession(request);
  const path = request.nextUrl.pathname;

  const isAdminRoute = isUnder(path, ADMIN_ROUTE);
  const isProtectedRoute = isAdminRoute || PROTECTED_ROUTES.some((r) => isUnder(path, r));

  if (!isProtectedRoute) {
    return response;
  }

  if (!claims) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', `${path}${request.nextUrl.search}`);
    return carrySession(response, NextResponse.redirect(loginUrl));
  }

  if (isAdminRoute && claims.is_admin !== true) {
    // A genuine 404, not a redirect or 403, so /admin looks like a route that
    // was never built.
    const notFoundUrl = new URL('/__admin_guard', request.url);
    return carrySession(response, NextResponse.rewrite(notFoundUrl, { status: 404 }));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static assets and image optimization,
     * so the session cookie still refreshes on every real navigation.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
