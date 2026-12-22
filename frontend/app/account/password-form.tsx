'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/createBrowserSupabaseClient';
import FormField, { INPUT_CLASS } from '@/components/FormField';
import FormSubmitRow from '@/components/FormSubmitRow';
import { textOrFallback } from '@/lib/textOrFallback';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type PasswordResult = { ok: true } | { ok: false; message: string };

function validatePasswords(password: string, confirmPassword: string): string | null {
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return null;
}

async function savePassword(password: string): Promise<PasswordResult> {
  try {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      return {
        ok: false,
        message: textOrFallback(error.message, 'Something went wrong. Please try again.'),
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'We could not reach the server. Check your connection and try again.',
    };
  }
}

interface PasswordFieldsProps {
  password: string;
  confirmPassword: string;
  onPasswordChange: (value: string) => void;
  onConfirmChange: (value: string) => void;
}

function PasswordFields({
  password,
  confirmPassword,
  onPasswordChange,
  onConfirmChange,
}: PasswordFieldsProps): React.JSX.Element {
  return (
    <>
      <FormField
        id="password"
        name="password"
        type="password"
        label="New Password"
        inputClassName={INPUT_CLASS}
        value={password}
        onChange={(e) => onPasswordChange(e.target.value)}
        autoComplete="new-password"
        required
      />
      <FormField
        id="confirmPassword"
        name="confirmPassword"
        type="password"
        label="Confirm Password"
        inputClassName={INPUT_CLASS}
        value={confirmPassword}
        onChange={(e) => onConfirmChange(e.target.value)}
        autoComplete="new-password"
        required
      />
    </>
  );
}

/**
 * Shared by app/account/password/page.tsx (an already-signed-in client
 * changing their password) and app/account/set-password/page.tsx (landing
 * after an invite/recovery email link, per auth/callback/route.ts). Both
 * cases already hold a valid Supabase Auth session by the time this
 * renders, so this is a direct client-side auth.updateUser() call — a
 * Supabase Auth operation, not a data write, so the browser client (anon
 * key only, never touches public.* tables) is the correct client here.
 */
export default function PasswordForm({ redirectTo }: { redirectTo: string }): React.JSX.Element {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    const invalid = validatePasswords(password, confirmPassword);
    if (invalid) {
      setStatus('error');
      setMessage(invalid);
      return;
    }

    setStatus('submitting');
    const result = await savePassword(password);
    if (!result.ok) {
      setStatus('error');
      setMessage(result.message);
      return;
    }

    setStatus('success');
    setMessage('Password updated.');
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <form className="max-w-[860px] flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
      <PasswordFields
        password={password}
        confirmPassword={confirmPassword}
        onPasswordChange={setPassword}
        onConfirmChange={setConfirmPassword}
      />
      <FormSubmitRow
        label="Save Password"
        busyLabel="Saving…"
        submitting={status === 'submitting'}
        message={message}
        tone={status === 'success' ? 'success' : 'error'}
      />
    </form>
  );
}
