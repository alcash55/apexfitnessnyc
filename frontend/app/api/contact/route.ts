import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/getDb';
import { notifyDiscord } from '@/lib/notifyDiscord';
import { cleanString } from '@/lib/cleanString';
import { readJsonBody } from '@/lib/readJsonBody';
import { textOrFallback } from '@/lib/textOrFallback';

export const runtime = 'nodejs';
// Never cache a form submission endpoint.
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLead(lead: {
  firstName: string;
  lastName: string;
  email: string;
}): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  if (!lead.firstName) fieldErrors.firstName = 'First name is required.';
  if (!lead.lastName) fieldErrors.lastName = 'Last name is required.';
  if (!lead.email) fieldErrors.email = 'Email is required.';
  else if (!EMAIL_RE.test(lead.email)) fieldErrors.email = 'Enter a valid email address.';
  return fieldErrors;
}

/** Returns whether the Discord ping went out. A failure is logged, never thrown. */
async function notifyLeadBestEffort(lead: Parameters<typeof notifyDiscord>[0]): Promise<boolean> {
  try {
    await notifyDiscord(lead);
    return true;
  } catch (error) {
    console.error('[contact] Discord notification failed:', error);
    return false;
  }
}

/**
 * Lead capture. Replaces the old standalone Express backend, which could not
 * run on Vercel (it only called listen() outside production and exported no
 * serverless handler) — so every submission from the live site was failing
 * against the visitor's own localhost.
 *
 * Note there is deliberately no GET here. The previous Express router exposed
 * GET /all, which returned every lead's name, email and phone with no
 * authentication at all.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ success: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: real users never fill a hidden field. Bots usually do.
  // Return 200 so the bot believes it succeeded and does not retry.
  if (cleanString(body.company, 100)) {
    return NextResponse.json({ success: true });
  }

  const firstName = cleanString(body.firstName, 100);
  const lastName = cleanString(body.lastName, 100);
  const email = cleanString(body.email, 255).toLowerCase();
  const phone = cleanString(body.phone, 40);

  const fieldErrors = validateLead({ firstName, lastName, email });

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { success: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 },
    );
  }

  try {
    const { error: insertError } = await getDb()
      .from('contacts')
      .insert({
        first_name: firstName,
        last_name: lastName,
        phone: textOrFallback(phone, null),
        email,
      });

    if (insertError) throw insertError;

    // Best-effort: the lead is already safely in Supabase above, so a
    // notification failure must never fail the request or the user sees an
    // error despite their submission having actually succeeded.
    await notifyLeadBestEffort({ firstName, lastName, email, phone });

    return NextResponse.json({ success: true });
  } catch (error) {
    // Log server-side for debugging, but never leak internals to the client.
    console.error('[contact] insert failed:', error);
    return NextResponse.json(
      {
        success: false,
        error:
          'Something went wrong on our end. Please email us directly and we will get right back to you.',
      },
      { status: 500 },
    );
  }
}
