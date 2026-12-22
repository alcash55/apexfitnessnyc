'use client';

import { useState } from 'react';
import FormSubmitRow from '@/components/FormSubmitRow';
import { submitJson } from '@/lib/submitJson';
import AccountFields, { type AccountFormValues } from './AccountFields';

type Profile = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  address: string | null;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function AccountForm({ profile }: { profile: Profile }): React.JSX.Element {
  const [form, setForm] = useState<AccountFormValues>({
    firstName: profile.first_name ?? '',
    lastName: profile.last_name ?? '',
    phone: profile.phone ?? '',
    address: profile.address ?? '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    setFieldErrors({});

    const result = await submitJson('/api/account/update', form);
    if (result.ok) {
      setStatus('success');
      setMessage('Your info has been updated.');
      return;
    }

    setFieldErrors(result.fieldErrors);
    setStatus('error');
    setMessage(result.message);
  }

  return (
    <form className="max-w-[860px] flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
      <AccountFields
        form={form}
        email={profile.email}
        fieldErrors={fieldErrors}
        onChange={handleChange}
      />
      <FormSubmitRow
        label="Save Changes"
        busyLabel="Saving…"
        submitting={status === 'submitting'}
        message={message}
        tone={status === 'success' ? 'success' : 'error'}
      />
    </form>
  );
}
