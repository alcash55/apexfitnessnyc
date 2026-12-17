import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SessionClaims } from '@/lib/auth';

// Two independent result queues, one per table, since getLibraryAccess now
// re-verifies both is_admin (admins table, via verifyIsAdmin) and the
// client_id link (clients table, via verifyClientLink) against the
// database before trusting either claim — plus a final clients lookup for
// current_offering_id once the link is confirmed.
const adminResults: unknown[] = [];
const clientsResults: unknown[] = [];
const eqMock = vi.fn();
const fromMock = vi.fn();

function makeQuery(table: string, results: unknown[]) {
  const query = {
    eq: (...args: unknown[]) => {
      eqMock(table, ...args);
      return query;
    },
    maybeSingle: async () => results.shift(),
  };
  return query;
}

vi.mock('@/lib/supabase/admin', () => ({
  getDb: () => ({
    from: (table: string) => {
      fromMock(table);
      return {
        select: () => makeQuery(table, table === 'admins' ? adminResults : clientsResults),
      };
    },
  }),
}));

// Imported after the mock so the module (and the lib/auth helpers it calls)
// picks up the mocked database.
const { getLibraryAccess } = await import('@/lib/libraryAccess');

const client = (overrides: Partial<SessionClaims> = {}): SessionClaims => ({
  sub: 'auth-user-1',
  email: 'client@example.com',
  is_admin: false,
  client_id: 'client-1',
  ...overrides,
});

describe('getLibraryAccess', () => {
  beforeEach(() => {
    adminResults.length = 0;
    clientsResults.length = 0;
    eqMock.mockReset();
    fromMock.mockReset();
  });

  it('lets in a client with a current program', async () => {
    clientsResults.push({ data: { id: 'client-1' }, error: null }); // verifyClientLink
    clientsResults.push({ data: { current_offering_id: 'offering-1' }, error: null });

    expect(await getLibraryAccess(client())).toBe('allowed');
    expect(eqMock).toHaveBeenCalledWith('clients', 'id', 'client-1');
    expect(eqMock).toHaveBeenCalledWith('clients', 'auth_user_id', 'auth-user-1');
  });

  it('refuses a client whose enrollment has ended', async () => {
    clientsResults.push({ data: { id: 'client-1' }, error: null }); // verifyClientLink
    clientsResults.push({ data: { current_offering_id: null }, error: null });
    expect(await getLibraryAccess(client())).toBe('no-program');
  });

  it('refuses a client_id with no matching profile, without reaching the enrollment check', async () => {
    clientsResults.push({ data: null, error: null }); // verifyClientLink finds no row at all
    expect(await getLibraryAccess(client())).toBe('unlinked');
    expect(clientsResults).toHaveLength(0); // the enrollment query was never consulted
  });

  it('refuses an account not linked to a client profile, without a lookup', async () => {
    expect(await getLibraryAccess(client({ client_id: null }))).toBe('unlinked');
    expect(fromMock).not.toHaveBeenCalledWith('clients');
  });

  it('refuses a signed-out visitor', async () => {
    expect(await getLibraryAccess(null)).toBe('signed-out');
  });

  it('lets in an admin the database still confirms', async () => {
    adminResults.push({ data: { auth_user_id: 'auth-user-1' }, error: null });
    expect(await getLibraryAccess(client({ is_admin: true, client_id: null }))).toBe('allowed');
    expect(fromMock).not.toHaveBeenCalledWith('clients');
  });

  it('refuses a revoked admin despite a still-valid is_admin claim', async () => {
    adminResults.push({ data: null, error: null }); // admins table no longer has this user
    expect(await getLibraryAccess(client({ is_admin: true, client_id: null }))).toBe('unlinked');
  });

  it("refuses a client whose link was severed despite a still-valid client_id claim", async () => {
    clientsResults.push({ data: null, error: null }); // verifyClientLink: auth_user_id no longer matches
    expect(await getLibraryAccess(client())).toBe('unlinked');
    expect(clientsResults).toHaveLength(0); // the enrollment query was never consulted
  });

  it('surfaces a database error instead of guessing', async () => {
    clientsResults.push({ data: { id: 'client-1' }, error: null }); // verifyClientLink
    clientsResults.push({ data: null, error: new Error('db down') });
    await expect(getLibraryAccess(client())).rejects.toThrow('db down');
  });
});
