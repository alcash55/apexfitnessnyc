import { getSessionClaims, verifyIsAdmin } from '@/lib/auth';

/** True when the request carries a valid session whose user is an admin. */
export async function isAdminCaller(): Promise<boolean> {
  const claims = await getSessionClaims();
  if (!claims) return false;
  return verifyIsAdmin(claims.sub);
}
