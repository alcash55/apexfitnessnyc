'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FormSubmitRow from '@/components/FormSubmitRow';
import { submitJson } from '@/lib/submitJson';
import ExpenseFields, { type ExpenseFormValues } from './ExpenseFields';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: ExpenseFormValues = {
  expenseDate: '',
  amount: '',
  category: '',
  description: '',
};

function toAmountCents(amount: string): number {
  const dollars = Number(amount);
  return Number.isFinite(dollars) ? Math.round(dollars * 100) : NaN;
}

/**
 * Adds a new business expense. The API's DB column is amount_cents, so the
 * dollar amount typed here is converted to cents client-side before POSTing
 * — the API itself expects amount_cents directly and does not accept a raw
 * dollar figure.
 */
export default function ExpenseForm(): React.JSX.Element {
  const router = useRouter();
  const [form, setForm] = useState<ExpenseFormValues>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    setFieldErrors({});

    const result = await submitJson('/api/admin/expenses', {
      expense_date: form.expenseDate,
      amount_cents: toAmountCents(form.amount),
      category: form.category,
      description: form.description,
    });
    if (result.ok) {
      setForm(EMPTY);
      setStatus('success');
      setMessage('Expense added.');
      router.refresh();
      return;
    }

    setFieldErrors(result.fieldErrors);
    setStatus('error');
    setMessage(result.message);
  }

  return (
    <div className="bg-card [border:1px_solid_var(--border)] p-8 mb-12 max-w-[860px]">
      <div className="font-condensed text-[0.9rem] tracking-button uppercase text-gold mb-6">
        Add Expense
      </div>
      <form className="flex flex-col gap-6" noValidate onSubmit={handleSubmit}>
        <ExpenseFields form={form} fieldErrors={fieldErrors} onChange={handleChange} />
        <FormSubmitRow
          label="Add Expense"
          busyLabel="Saving…"
          submitting={status === 'submitting'}
          message={message}
          tone={status === 'success' ? 'success' : 'error'}
        />
      </form>
    </div>
  );
}
