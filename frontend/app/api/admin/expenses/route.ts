import { NextRequest, NextResponse } from 'next/server';
import { isAdminCaller } from '@/lib/isAdminCaller';
import { getDb } from '@/lib/getDb';
import { cleanString } from '@/lib/cleanString';
import { readJsonBody, type JsonValue } from '@/lib/readJsonBody';
import { textOrFallback } from '@/lib/textOrFallback';

export const runtime = 'nodejs';
// Never cache an admin data endpoint.
export const dynamic = 'force-dynamic';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}

function validateExpense(
  expenseDate: string,
  amountCents: JsonValue | undefined,
): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!expenseDate) fieldErrors.expense_date = 'Date is required.';
  else if (!isValidDateString(expenseDate)) fieldErrors.expense_date = 'Enter a valid date.';

  if (typeof amountCents !== 'number' || !Number.isInteger(amountCents) || amountCents <= 0) {
    fieldErrors.amount_cents = 'Amount must be a positive number.';
  }
  return fieldErrors;
}

/**
 * Business expense tracking (rent, equipment, supplies) — unrelated to
 * client billing. Service-role only, no RLS, so both handlers gate on
 * verifyIsAdmin() as the very first thing, before any DB access.
 *
 * The 404 (rather than 401/403) matches middleware.ts's "hidden by rule"
 * posture for /admin/* — an unauthenticated or non-admin caller cannot
 * distinguish this from a route that was never built.
 */
export async function GET(): Promise<NextResponse> {
  if (!(await isAdminCaller())) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    const { data, error } = await getDb()
      .from('expenses')
      .select('id,expense_date,amount_cents,category,description,created_at')
      .order('expense_date', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, expenses: data ?? [] });
  } catch (error) {
    console.error('[admin/expenses] list failed:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong on our end. Please try again shortly.' },
      { status: 500 },
    );
  }
}

/**
 * Creates a business expense. The API accepts amount_cents directly (the
 * DB column is already in cents) — the admin page's form is responsible
 * for converting a dollar input into cents before POSTing here.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!(await isAdminCaller())) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ success: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const expenseDate = cleanString(body.expense_date, 10);
  const category = cleanString(body.category, 100);
  const description = cleanString(body.description, 500);
  const amountCents = body.amount_cents;

  const fieldErrors = validateExpense(expenseDate, amountCents);

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { success: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await getDb()
      .from('expenses')
      .insert({
        expense_date: expenseDate,
        amount_cents: amountCents,
        category: textOrFallback(category, null),
        description: textOrFallback(description, null),
      })
      .select('id,expense_date,amount_cents,category,description,created_at')
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, expense: data }, { status: 201 });
  } catch (error) {
    console.error('[admin/expenses] insert failed:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong on our end. Please try again shortly.' },
      { status: 500 },
    );
  }
}
