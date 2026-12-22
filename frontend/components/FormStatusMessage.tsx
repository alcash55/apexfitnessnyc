interface FormStatusMessageProps {
  message: string;
  tone: 'success' | 'error';
}

export default function FormStatusMessage({
  message,
  tone,
}: FormStatusMessageProps): React.JSX.Element {
  return (
    <p
      role="status"
      aria-live="polite"
      style={{
        fontSize: '0.9rem',
        lineHeight: 1.6,
        color: tone === 'success' ? 'var(--color-success)' : 'var(--color-error)',
      }}
    >
      {message}
    </p>
  );
}
