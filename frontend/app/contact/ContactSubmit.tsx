import type { SubmitStatus } from './useContact';
import { Button } from '@/components/ui/button';

export default function ContactSubmit({
  consent,
  status,
  message,
}: {
  consent: boolean;
  status: SubmitStatus;
  message: string;
}): React.JSX.Element {
  return (
    <>
      <Button
        variant="unstyled"
        type="submit"
        className="btn-gold"
        disabled={!consent || status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending…' : 'Submit'}
      </Button>

      {message && (
        <p
          role="status"
          aria-live="polite"
          style={{
            marginTop: '1rem',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            color: status === 'success' ? 'var(--color-success)' : 'var(--color-error)',
          }}
        >
          {message}
        </p>
      )}
    </>
  );
}
