'use client';
import { Button } from '@/components/ui/button';

import { useState, type CSSProperties } from 'react';
import { readBody, stringField } from '@/lib/submitJson';
import { textOrFallback } from '@/lib/textOrFallback';

function payButtonStyle(loading: boolean, highlight: boolean): CSSProperties {
  return {
    width: '100%',
    padding: '1.1rem',
    border: 'none',
    cursor: loading ? 'wait' : 'pointer',
    opacity: loading ? 0.6 : 1,
    background: highlight ? 'var(--gold)' : 'rgba(200,168,75,0.1)',
    color: highlight ? 'var(--black)' : 'var(--gold)',
    fontFamily: 'var(--font-condensed)',
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    fontSize: '0.95rem',
    transition: 'all 0.3s',
  };
}

type CheckoutResult = { url: string; error: '' } | { url: ''; error: string };

async function requestCheckout(planId: string): Promise<CheckoutResult> {
  try {
    const res = await fetch('/api/payments/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId }),
    });

    const data = await readBody(res);
    const url = stringField(data, 'url');

    if (!res.ok || !url) {
      return {
        url: '',
        error: textOrFallback(
          stringField(data, 'error'),
          'We could not start checkout. Please try again.',
        ),
      };
    }
    return { url, error: '' };
  } catch {
    return {
      url: '',
      error: 'We could not reach the payment server. Check your connection and try again.',
    };
  }
}

/**
 * Client-side "Pay Now" trigger for an authenticated client's /payments page.
 *
 * Mirrors app/programs/ProgramsPage.tsx's startCheckout: POST the plan id, redirect
 * to the Stripe-hosted URL we get back, surface a loading state and any
 * error inline. This one posts to /api/payments/checkout (authenticated)
 * instead of /api/checkout (anonymous) so the session carries client_id.
 */
export default function PayButton({
  planId,
  label = 'Pay Now',
  highlight = false,
}: {
  planId: string;
  label?: string;
  highlight?: boolean;
}): React.JSX.Element {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const startCheckout = async () => {
    setError('');
    setLoading(true);

    const result = await requestCheckout(planId);
    if (result.url) {
      window.location.href = result.url;
      return;
    }

    setError(result.error);
    setLoading(false);
  };

  return (
    <div>
      <Button
        variant="unstyled"
        onClick={startCheckout}
        disabled={loading}
        aria-busy={loading}
        style={payButtonStyle(loading, highlight)}
      >
        {loading ? 'Redirecting…' : label}
      </Button>

      {error && (
        <p
          role="alert"
          style={{ color: 'var(--color-error)', fontSize: '0.8rem', marginTop: '0.6rem' }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
