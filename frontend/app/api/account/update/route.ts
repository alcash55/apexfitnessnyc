import { NextRequest, NextResponse } from 'next/server';
import { getSessionClaims } from '@/lib/auth';
import { getDb } from '@/lib/getDb';
import { cleanString } from '@/lib/cleanString';
import { readJsonBody } from '@/lib/readJsonBody';
import { textOrFallback } from '@/lib/textOrFallback';

export const runtime = 'nodejs';
// Never cache a write endpoint.
export const dynamic = 'force-dynamic';

/**
 * Updates the signed-in client's own profile fields. Email is deliberately
 * excluded — changing a login email is a separate, higher-stakes flow and is
 * out of scope here (see app/account/account-form.tsx, which renders email
 * read-only).
 *
 * client_id is re-derived server-side from the verified session on every
 * request, never taken from the request body, so a client can only ever
 * update their own row.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const claims = await getSessionClaims();

  if (!claims) {
    return NextResponse.json({ success: false, error: 'Not signed in.' }, { status: 401 });
  }

  if (!claims.client_id) {
    return NextResponse.json(
      { success: false, error: "Your login isn't linked to a client profile yet." },
      { status: 409 },
    );
  }

  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ success: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const firstName = cleanString(body.firstName, 100);
  const lastName = cleanString(body.lastName, 100);
  const phone = cleanString(body.phone, 40);
  const address = cleanString(body.address, 255);

  const fieldErrors: Record<string, string> = {};
  if (!firstName) fieldErrors.firstName = 'First name is required.';
  if (!lastName) fieldErrors.lastName = 'Last name is required.';

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { success: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 },
    );
  }

  try {
    const { error } = await getDb()
      .from('clients')
      .update({
        first_name: firstName,
        last_name: lastName,
        phone: textOrFallback(phone, null),
        address: textOrFallback(address, null),
      })
      .eq('id', claims.client_id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[account/update] update failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Something went wrong on our end. Please try again shortly.',
      },
      { status: 500 },
    );
  }
}
