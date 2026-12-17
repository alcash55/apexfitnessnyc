import type { SessionClaims } from '@/lib/auth';
import { verifyIsAdmin, verifyClientLink } from '@/lib/auth';
import { getDb } from '@/lib/supabase/admin';

/**
 * Who may open the members-only exercise library (/library).
 *
 * proxy.ts already sends signed-out visitors to /login. On top of that,
 * a client needs a current program enrollment: clients.current_offering_id,
 * which the client_offerings trigger keeps pointing at their open enrollment
 * (end_date null). Ending the enrollment in /admin ends library access.
 * Admins always get in.
 *
 * Every check here is re-verified against the database rather than read off
 * the JWT: is_admin via verifyIsAdmin(), client_id's link via
 * verifyClientLink(). Neither claim retroactively updates when admin status
 * is revoked or a client's login is deactivated/purged — re-checking means
 * access ends as soon as the underlying row does, not when the token next
 * refreshes.
 */
export type LibraryAccess = 'allowed' | 'signed-out' | 'unlinked' | 'no-program';

export async function getLibraryAccess(claims: SessionClaims | null): Promise<LibraryAccess> {
  if (!claims) return 'signed-out';
  if (claims.is_admin && (await verifyIsAdmin(claims.sub))) return 'allowed';
  if (!claims.client_id) return 'unlinked';
  if (!(await verifyClientLink(claims.client_id, claims.sub))) return 'unlinked';

  const { data, error } = await getDb()
    .from('clients')
    .select('current_offering_id')
    .eq('id', claims.client_id)
    .maybeSingle<{ current_offering_id: string | null }>();
  if (error) throw error;

  return data?.current_offering_id ? 'allowed' : 'no-program';
}
