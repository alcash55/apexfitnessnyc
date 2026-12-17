import { pageMetadata } from '@/lib/metadata';
import PasswordForm from '../password-form';

export const metadata = pageMetadata({
  title: 'Set Your Password | ApexFitnessNYC',
  description: 'Set your password to finish setting up or recovering your APEX account.',
  path: '/account/set-password',
  privatePage: true,
});

/**
 * Where invite and reset links land after /auth/callback has verified them and
 * signed the user in. proxy.ts sends anyone without a session to Login, so an
 * expired or reused link never reaches this form. Setting a password changes
 * only the password: client links and admin access come from the database.
 */
export default function SetPasswordPage() {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        <div className="section-label">Welcome</div>
        <h2 className="section-h2">Set Your Password</h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          Choose a password to finish setting up your account.
        </p>

        <PasswordForm redirectTo="/account" />
      </div>
    </div>
  );
}
