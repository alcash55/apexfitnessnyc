'use client';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { stringField, submitJson } from '@/lib/submitJson';
import { textOrFallback } from '@/lib/textOrFallback';

type Status = 'idle' | 'submitting' | 'error';

function ConfirmCheckbox({
  confirmed,
  onChange,
}: {
  confirmed: boolean;
  onChange: (value: boolean) => void;
}): React.JSX.Element {
  return (
    <Label
      unstyled
      className="flex flex-col gap-2"
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '0.75rem', maxWidth: 600 }}
    >
      <input
        type="checkbox"
        checked={confirmed}
        onChange={(e) => onChange(e.target.checked)}
        style={{ marginTop: '0.2rem', accentColor: 'var(--gold)' }}
      />
      <span style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
        I understand this will permanently remove my ability to log in, and that a coach will need
        to re-invite me if I want access again.
      </span>
    </Label>
  );
}

export default function DeleteAccountForm(): React.JSX.Element {
  const router = useRouter();
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleDelete() {
    setStatus('submitting');
    setMessage('');

    const result = await submitJson('/api/account/delete');
    if (result.ok) {
      router.push(textOrFallback(stringField(result.data, 'redirectTo'), '/'));
      router.refresh();
      return;
    }

    setStatus('error');
    setMessage(result.message);
  }

  return (
    <div>
      <ConfirmCheckbox confirmed={confirmed} onChange={setConfirmed} />

      <div className="flex items-center gap-6" style={{ marginTop: '2rem' }}>
        <Button
          variant="unstyled"
          type="button"
          className="inline-block [background:transparent] [border:1px_solid_var(--color-error)] text-error py-[0.9rem] px-8 font-condensed text-[0.85rem] tracking-[0.1em] uppercase cursor-pointer [transition:background-color_0.2s,_color_0.2s] [&:hover:not(:disabled)]:bg-error [&:hover:not(:disabled)]:text-black disabled:opacity-[0.5] disabled:cursor-not-allowed"
          disabled={!confirmed || status === 'submitting'}
          onClick={handleDelete}
        >
          {status === 'submitting' ? 'Deleting…' : 'Permanently Delete My Login'}
        </Button>

        {message && (
          <p
            role="status"
            aria-live="polite"
            style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--color-error)' }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
