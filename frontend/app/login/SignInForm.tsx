'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import LinkButton from './LinkButton';
import FieldError from '@/components/FieldError';
import FormField, { INPUT_CLASS_BASIC } from '@/components/FormField';
import { createBrowserSupabaseClient } from '@/lib/supabase/createBrowserSupabaseClient';
import { textOrFallback } from '@/lib/textOrFallback';

type Status = 'idle' | 'submitting' | 'error' | 'success';

interface SignInFormProps {
  next: string;
  email: string;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onForgot: () => void;
}

async function signIn(email: string, password: string): Promise<string | null> {
  const supabase = createBrowserSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (!error) return null;
  return textOrFallback(error.message, 'Could not sign in. Check your email and password.');
}

interface SignInFieldsProps {
  email: string;
  password: string;
  invalid: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
}

function SignInFields({
  email,
  password,
  invalid,
  onEmailChange,
  onPasswordChange,
}: SignInFieldsProps): React.JSX.Element {
  return (
    <>
      <FormField
        id="email"
        name="email"
        type="email"
        label="Email Address"
        placeholder="EMAIL ADDRESS"
        inputClassName={INPUT_CLASS_BASIC}
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        aria-invalid={invalid}
        required
      />
      <FormField
        id="password"
        name="password"
        type="password"
        label="Password"
        placeholder="PASSWORD"
        inputClassName={INPUT_CLASS_BASIC}
        value={password}
        onChange={(e) => onPasswordChange(e.target.value)}
        aria-invalid={invalid}
        required
      />
    </>
  );
}

export default function SignInForm({
  next,
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onForgot,
}: SignInFormProps): React.JSX.Element {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleLogin(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');
    setStatus('submitting');

    const errorMessage = await signIn(email, password);

    if (errorMessage) {
      setStatus('error');
      setMessage(errorMessage);
      return;
    }

    setStatus('success');
    router.push(next);
    router.refresh();
  }

  return (
    <form className="max-w-[420px] flex flex-col gap-6" noValidate onSubmit={handleLogin}>
      <SignInFields
        email={email}
        password={password}
        invalid={status === 'error'}
        onEmailChange={onEmailChange}
        onPasswordChange={onPasswordChange}
      />

      <Button
        variant="unstyled"
        type="submit"
        className="btn-gold"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Signing In…' : 'Sign In'}
      </Button>

      <LinkButton onClick={onForgot}>Forgot password?</LinkButton>

      {message && status === 'error' && <FieldError text={message} />}
    </form>
  );
}
