'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import FormField, { INPUT_CLASS_BASIC } from '@/components/FormField';
import FormStatusMessage from '@/components/FormStatusMessage';
import { createBrowserSupabaseClient } from '@/lib/supabase/createBrowserSupabaseClient';
import { textOrFallback } from '@/lib/textOrFallback';
import LinkButton from './LinkButton';

type Status = 'idle' | 'submitting' | 'error' | 'success';

interface ForgotPasswordFormProps {
  email: string;
  onEmailChange: (value: string) => void;
  onBack: () => void;
}

async function requestReset(email: string): Promise<string | null> {
  const supabase = createBrowserSupabaseClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/callback?next=/account/set-password`,
  });
  if (!error) return null;
  return textOrFallback(error.message, 'Something went wrong. Please try again.');
}

export default function ForgotPasswordForm({
  email,
  onEmailChange,
  onBack,
}: ForgotPasswordFormProps): React.JSX.Element {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleForgot(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');
    setStatus('submitting');

    const errorMessage = await requestReset(email);

    if (errorMessage) {
      setStatus('error');
      setMessage(errorMessage);
      return;
    }

    setStatus('success');
    setMessage("If that email has an account, we've sent a password reset link.");
  }

  return (
    <form className="max-w-[420px] flex flex-col gap-6" noValidate onSubmit={handleForgot}>
      <FormField
        id="forgot-email"
        name="email"
        type="email"
        label="Email Address"
        placeholder="EMAIL ADDRESS"
        inputClassName={INPUT_CLASS_BASIC}
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        required
      />

      <Button
        variant="unstyled"
        type="submit"
        className="btn-gold"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending…' : 'Send Reset Link'}
      </Button>

      <LinkButton onClick={onBack}>Back to login</LinkButton>

      {message && (
        <FormStatusMessage message={message} tone={status === 'error' ? 'error' : 'success'} />
      )}
    </form>
  );
}
