import { pageMetadata } from '@/lib/metadata';
import { redirect } from 'next/navigation';
import { getSessionClaims } from '@/lib/auth';
import { safeNextPath } from '@/lib/safe-redirect';
import LoginForm from './login-form';

export const metadata = pageMetadata({
  title: 'Login | ApexFitnessNYC',
  description: 'Sign in to your APEX account or request a password reset.',
  path: '/login',
  privatePage: true,
});

export const dynamic = 'force-dynamic';

const LINK_ERRORS: Record<string, string> = {
  link_invalid: 'That link has expired or was already used. Request a new reset link below.',
};

/**
 * Sign-in for invited clients and admins. There is no public signup: an admin
 * invites each client from the roster, and the invite email leads to
 * /account/set-password. Signups are also turned off in Supabase Auth, since
 * hiding a form does not stop someone calling the signup API directly.
 *
 * `next` is checked here, once, before it reaches either the redirect below
 * or the form's router.push().
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next, '/dashboard');
  const linkError = params.error ? LINK_ERRORS[params.error] : undefined;
  const claims = await getSessionClaims();

  if (claims) {
    redirect(next);
  }

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 480 }}>
        <div className="section-label">Members</div>
        <h2 className="section-h2">Login</h2>
        <p className="section-sub" style={{ marginBottom: '2.5rem' }}>
          Sign in to view your dashboard, track your progress, and manage your account. Accounts are
          invite-only: your coach sends the invite by email.
        </p>

        <LoginForm next={next} linkError={linkError} />
      </div>
    </div>
  );
}
