import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const constructEventMock = vi.fn();

// orders table
const ordersUpsertMock = vi.fn();
const ordersUpdateEqMock = vi.fn();
const ordersUpdateMock = vi.fn(() => ({ eq: ordersUpdateEqMock }));
const ordersMaybeSingleMock = vi.fn();
const ordersSelectEqMock = vi.fn(() => ({ maybeSingle: ordersMaybeSingleMock }));
const ordersSelectMock = vi.fn(() => ({ eq: ordersSelectEqMock }));

// training_payments table
const paymentsUpsertMock = vi.fn();
const paymentsUpdateEqMock = vi.fn();
const paymentsUpdateMock = vi.fn(() => ({ eq: paymentsUpdateEqMock }));

vi.mock('@/lib/stripe', () => ({
  getStripe: () => ({ webhooks: { constructEvent: constructEventMock } }),
}));

const fromMock = vi.fn((table: string) => {
  if (table === 'orders') {
    return { upsert: ordersUpsertMock, update: ordersUpdateMock, select: ordersSelectMock };
  }
  if (table === 'training_payments') {
    return { upsert: paymentsUpsertMock, update: paymentsUpdateMock };
  }
  throw new Error(`Unexpected table in test: ${table}`);
});

vi.mock('@/lib/supabase/admin', () => ({
  getDb: () => ({ from: fromMock }),
}));

// Imported after the mocks so the route picks up the mocked modules.
const { POST } = await import('@/app/api/stripe/webhook/route');

function makeRequest(rawBody: string) {
  return new NextRequest('http://localhost/api/stripe/webhook', {
    method: 'POST',
    body: rawBody,
    headers: { 'stripe-signature': 'test-signature' },
  });
}

function paidSession(metadata: Record<string, string> = {}) {
  return {
    type: 'checkout.session.completed',
    data: {
      object: {
        id: 'cs_test_123',
        payment_intent: 'pi_test_123',
        payment_status: 'paid',
        amount_total: 45000,
        currency: 'usd',
        customer_details: { email: 'client@example.com', name: 'Test Client', phone: null },
        customer_email: null,
        metadata,
      },
    },
  };
}

function refundEvent(overrides: { amount?: number; amount_refunded?: number } = {}) {
  return {
    type: 'charge.refunded',
    data: {
      object: {
        payment_intent: 'pi_test_123',
        amount: overrides.amount ?? 45000,
        amount_refunded: overrides.amount_refunded ?? 45000,
      },
    },
  };
}

describe('POST /api/stripe/webhook', () => {
  beforeEach(() => {
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
    constructEventMock.mockReset();

    ordersUpsertMock.mockReset().mockResolvedValue({ error: null });
    ordersUpdateEqMock.mockReset().mockResolvedValue({ error: null });
    ordersUpdateMock.mockClear();
    ordersMaybeSingleMock.mockReset().mockResolvedValue({ data: null, error: null });
    ordersSelectEqMock.mockClear();
    ordersSelectMock.mockClear();

    paymentsUpsertMock.mockReset().mockResolvedValue({ error: null });
    paymentsUpdateEqMock.mockReset().mockResolvedValue({ error: null });
    paymentsUpdateMock.mockClear();

    fromMock.mockClear();
  });

  describe('checkout.session.completed — training_payments branch', () => {
    it('records the order but does NOT touch training_payments for an anonymous purchase (no client_id)', async () => {
      const event = paidSession({ plan_id: 'program-2-month', plan_name: '2-Month Program' });
      constructEventMock.mockReturnValue(event);

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(ordersUpsertMock).toHaveBeenCalledTimes(1);
      expect(paymentsUpsertMock).not.toHaveBeenCalled();
    });

    it('upserts training_payments (keyed on stripe_session_id, ignoring duplicates) when metadata.client_id is present', async () => {
      const event = paidSession({
        plan_id: 'program-2-month',
        plan_name: '2-Month Program',
        client_id: 'client-123',
      });
      constructEventMock.mockReturnValue(event);

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(ordersUpsertMock).toHaveBeenCalledTimes(1);
      expect(paymentsUpsertMock).toHaveBeenCalledTimes(1);

      const [insertedRow, options] = paymentsUpsertMock.mock.calls[0];
      expect(insertedRow.stripe_session_id).toBe('cs_test_123');
      expect(insertedRow.client_id).toBe('client-123');
      expect(insertedRow.amount_cents).toBe(45000);
      expect(insertedRow.note).toBe('Payment for 2-Month Program');
      expect(insertedRow.payment_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(options).toEqual({ onConflict: 'stripe_session_id', ignoreDuplicates: true });
    });

    it('falls back to a null note when metadata.plan_name is missing', async () => {
      const event = paidSession({ client_id: 'client-123' });
      constructEventMock.mockReturnValue(event);

      await POST(makeRequest(JSON.stringify(event)));

      const insertedRow = paymentsUpsertMock.mock.calls[0][0];
      expect(insertedRow.note).toBeNull();
    });

    it('a retried delivery of the same session upserts (not inserts) so a duplicate cannot be created', async () => {
      const event = paidSession({ client_id: 'client-123', plan_name: 'Plan' });
      constructEventMock.mockReturnValue(event);

      await POST(makeRequest(JSON.stringify(event)));
      await POST(makeRequest(JSON.stringify(event)));

      // Same session id both times — dedup is enforced by the unique index +
      // ignoreDuplicates at the DB layer, but the app always goes through
      // upsert rather than a plain insert for every delivery.
      expect(paymentsUpsertMock).toHaveBeenCalledTimes(2);
      expect(paymentsUpsertMock.mock.calls[0][0].stripe_session_id).toBe('cs_test_123');
      expect(paymentsUpsertMock.mock.calls[1][0].stripe_session_id).toBe('cs_test_123');
    });

    it('returns 500 and does not swallow an error upserting training_payments', async () => {
      const event = paidSession({ client_id: 'client-123', plan_name: 'Plan' });
      constructEventMock.mockReturnValue(event);
      paymentsUpsertMock.mockResolvedValue({ error: { message: 'upsert failed' } });

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(500);
    });
  });

  describe('charge.refunded', () => {
    it('marks a fully-refunded charge as "refunded" with the refunded amount', async () => {
      const event = refundEvent({ amount: 45000, amount_refunded: 45000 });
      constructEventMock.mockReturnValue(event);
      ordersMaybeSingleMock.mockResolvedValue({
        data: { stripe_session_id: 'cs_test_123' },
        error: null,
      });

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(ordersUpdateMock).toHaveBeenCalledWith({ status: 'refunded', amount_refunded: 45000 });
      expect(ordersUpdateEqMock).toHaveBeenCalledWith('stripe_payment_intent', 'pi_test_123');
    });

    it('marks a partial refund as "partially_refunded" rather than fully refunded', async () => {
      const event = refundEvent({ amount: 45000, amount_refunded: 10000 });
      constructEventMock.mockReturnValue(event);
      ordersMaybeSingleMock.mockResolvedValue({
        data: { stripe_session_id: 'cs_test_123' },
        error: null,
      });

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(ordersUpdateMock).toHaveBeenCalledWith({
        status: 'partially_refunded',
        amount_refunded: 10000,
      });
    });

    it('propagates the refunded amount to the matching training_payments ledger row', async () => {
      const event = refundEvent({ amount: 45000, amount_refunded: 45000 });
      constructEventMock.mockReturnValue(event);
      ordersMaybeSingleMock.mockResolvedValue({
        data: { stripe_session_id: 'cs_test_123' },
        error: null,
      });

      await POST(makeRequest(JSON.stringify(event)));

      expect(paymentsUpdateMock).toHaveBeenCalledWith({ amount_refunded: 45000 });
      expect(paymentsUpdateEqMock).toHaveBeenCalledWith('stripe_session_id', 'cs_test_123');
    });

    it('skips the training_payments update when no order matches the payment intent', async () => {
      const event = refundEvent();
      constructEventMock.mockReturnValue(event);
      ordersMaybeSingleMock.mockResolvedValue({ data: null, error: null });

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(paymentsUpdateMock).not.toHaveBeenCalled();
    });

    it('ignores a charge with no payment_intent', async () => {
      const event = {
        type: 'charge.refunded',
        data: { object: { payment_intent: null, amount: 45000, amount_refunded: 45000 } },
      };
      constructEventMock.mockReturnValue(event);

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(200);
      expect(ordersUpdateMock).not.toHaveBeenCalled();
    });

    it('returns 500 if the orders update fails', async () => {
      const event = refundEvent();
      constructEventMock.mockReturnValue(event);
      ordersUpdateEqMock.mockResolvedValue({ error: { message: 'update failed' } });

      const res = await POST(makeRequest(JSON.stringify(event)));

      expect(res.status).toBe(500);
    });
  });
});
