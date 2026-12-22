import type { UseContactResult } from './useContact';
import { Input } from '@/components/ui/input';

export default function ContactHoneypot({
  form,
  handleChange,
}: {
  form: UseContactResult['form'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}): React.JSX.Element {
  return (
    <>
      {/* Honeypot: hidden from humans and screen readers, tempting to bots. */}
      <Input
        unstyled
        type="text"
        name="company"
        value={form.company}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: 1,
          height: 1,
          opacity: 0,
        }}
      />
    </>
  );
}
