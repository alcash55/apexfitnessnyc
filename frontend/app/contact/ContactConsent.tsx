import { Label } from '@/components/ui/label';
import Link from 'next/link';
import type { Dispatch, SetStateAction } from 'react';

export default function ContactConsent({
  consent,
  setConsent,
}: {
  consent: boolean;
  setConsent: Dispatch<SetStateAction<boolean>>;
}): React.JSX.Element {
  return (
    <Label
      unstyled
      className="flex items-start gap-3 text-[0.85rem] text-muted leading-[1.5] [&_input]:mt-[0.2rem] [&_input]:accent-gold [&_a]:text-gold"
    >
      <input
        type="checkbox"
        checked={consent}
        onChange={(e) => setConsent(e.target.checked)}
        required
      />
      <span>
        I agree to the <Link href="/privacy">Privacy Policy</Link> and consent to APEX storing my
        information to respond to this inquiry. See how we handle{' '}
        <Link href="/privacy#consent-for-health-information">health information</Link>.
      </span>
    </Label>
  );
}
