'use client';

import { useState } from 'react';
import ForgotPasswordForm from './ForgotPasswordForm';
import SignInForm from './SignInForm';

type Mode = 'login' | 'forgot';

/**
 * There is no signup form here — account creation is admin-invite-only (see
 * the approved auth plan). This component only ever signs an existing user
 * in, or kicks off Supabase's password-recovery email.
 *
 * Both actions call lib/supabase/createBrowserSupabaseClient.ts's Auth-only client directly, no
 * API route: Supabase Auth itself sets the session cookie via @supabase/ssr,
 * and middleware.ts is what actually persists/refreshes it on navigation.
 */
export default function LoginForm({ next }: { next: string }): React.JSX.Element {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (mode === 'forgot') {
    return (
      <ForgotPasswordForm email={email} onEmailChange={setEmail} onBack={() => setMode('login')} />
    );
  }

  return (
    <SignInForm
      next={next}
      email={email}
      password={password}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onForgot={() => setMode('forgot')}
    />
  );
}
