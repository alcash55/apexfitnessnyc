import { NextRequest, NextResponse } from 'next/server';
import { isAdminCaller } from '@/lib/isAdminCaller';
import { getDb } from '@/lib/getDb';
import { getBaseUrl } from '@/lib/stripe';
import { readJsonBody, type JsonValue } from '@/lib/readJsonBody';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns the normalized email, or null when it is missing or malformed. */
function parseInviteEmail(value: JsonValue | undefined): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return EMAIL_RE.test(email) ? email : null;
}

/**
 * Admin-only: sends a Supabase Auth invite to the given email and links the
 * resulting auth identity to this client's row (auth_user_id + email are
 * only ever written together here, so they can never drift apart).
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  if (!(await isAdminCaller())) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const { id } = await params;

  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const email = parseInviteEmail(body.email);
  if (!email) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  try {
    const { data, error } = await getDb().auth.admin.inviteUserByEmail(email, {
      redirectTo: `${getBaseUrl()}/auth/callback?next=/account/set-password`,
    });

    if (error || !data?.user) {
      console.error('[admin/clients/invite] inviteUserByEmail failed:', error);
      return NextResponse.json(
        { error: 'Could not send invite. The email may already be in use.' },
        { status: 400 },
      );
    }

    const { error: updateError } = await getDb()
      .from('clients')
      .update({ email, auth_user_id: data.user.id })
      .eq('id', id);

    if (updateError) throw updateError;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[admin/clients/invite] failed:', error);
    return NextResponse.json(
      { error: 'Something went wrong on our end. Please try again shortly.' },
      { status: 500 },
    );
  }
}
