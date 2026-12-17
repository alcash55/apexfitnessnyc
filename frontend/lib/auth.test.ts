import { beforeEach, describe, expect, it, vi } from 'vitest';

// Chain under test: getDb().from(table).select(...).eq(...)[.eq(...)].maybeSingle()
const resultQueue: unknown[] = [];
const eqMock = vi.fn();
const fromMock = vi.fn();

function makeQuery(table: string) {
  const query = {
    eq: (...args: unknown[]) => {
      eqMock(table, ...args);
      return query;
    },
    maybeSingle: async () => resultQueue.shift(),
  };
  return query;
}

vi.mock('@/lib/supabase/admin', () => ({
  getDb: () => ({
    from: (table: string) => {
      fromMock(table);
      return { select: () => makeQuery(table) };
    },
  }),
}));

// Imported after the mock so the module picks up the mocked database.
const { verifyIsAdmin, verifyClientLink } = await import('@/lib/auth');

describe('verifyIsAdmin', () => {
  beforeEach(() => {
    resultQueue.length = 0;
    eqMock.mockReset();
    fromMock.mockReset();
  });

  it('confirms a current admin against the database', async () => {
    resultQueue.push({ data: { auth_user_id: 'user-1' }, error: null });

    expect(await verifyIsAdmin('user-1')).toBe(true);
    expect(fromMock).toHaveBeenCalledWith('admins');
    expect(eqMock).toHaveBeenCalledWith('admins', 'auth_user_id', 'user-1');
  });

  it('rejects a revoked admin even though their JWT still carries is_admin: true', async () => {
    // The admins row is gone (role removed), but the caller is only
    // checking verifyIsAdmin()'s own re-check here — the stale claim never
    // enters this function at all, which is the point: the database, not
    // the token, is the source of truth.
    resultQueue.push({ data: null, error: null });

    expect(await verifyIsAdmin('revoked-user')).toBe(false);
  });

  it('fails closed on a database error rather than assuming admin', async () => {
    resultQueue.push({ data: null, error: new Error('db down') });

    expect(await verifyIsAdmin('user-1')).toBe(false);
  });
});

describe('verifyClientLink', () => {
  beforeEach(() => {
    resultQueue.length = 0;
    eqMock.mockReset();
    fromMock.mockReset();
  });

  it('confirms a client_id still linked to the authenticated user', async () => {
    resultQueue.push({ data: { id: 'client-1' }, error: null });

    expect(await verifyClientLink('client-1', 'user-1')).toBe(true);
    expect(fromMock).toHaveBeenCalledWith('clients');
    expect(eqMock).toHaveBeenCalledWith('clients', 'id', 'client-1');
    expect(eqMock).toHaveBeenCalledWith('clients', 'auth_user_id', 'user-1');
  });

  it('rejects a client whose auth_user_id was cleared (deactivated/purged) even with a valid client_id claim', async () => {
    resultQueue.push({ data: null, error: null });

    expect(await verifyClientLink('client-1', 'former-user')).toBe(false);
  });

  it('fails closed on a database error rather than assuming linked', async () => {
    resultQueue.push({ data: null, error: new Error('db down') });

    expect(await verifyClientLink('client-1', 'user-1')).toBe(false);
  });
});
