import { Button } from '@/components/ui/button';
import FormStatusMessage from '@/components/FormStatusMessage';

interface FormSubmitRowProps {
  label: string;
  busyLabel: string;
  submitting: boolean;
  message: string;
  tone: 'success' | 'error';
}

export default function FormSubmitRow({
  label,
  busyLabel,
  submitting,
  message,
  tone,
}: FormSubmitRowProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-6">
      <Button variant="unstyled" type="submit" className="btn-gold" disabled={submitting}>
        {submitting ? busyLabel : label}
      </Button>
      {message && <FormStatusMessage message={message} tone={tone} />}
    </div>
  );
}
