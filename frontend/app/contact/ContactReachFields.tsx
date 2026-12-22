import ContactTextField from '@/app/contact/ContactTextField';
import type { UseContactResult } from './useContact';

export default function ContactReachFields({
  form,
  handleChange,
  fieldErrors,
}: {
  form: UseContactResult['form'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fieldErrors: Record<string, string>;
}): React.JSX.Element {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-8 mobile-down:grid-cols-[1fr] mobile-down:gap-6">
      <ContactTextField
        name="phone"
        label="Phone Number"
        placeholder="PHONE NUMBER"
        type="tel"
        value={form.phone}
        onChange={handleChange}
      />
      <ContactTextField
        name="email"
        label="Email Address"
        placeholder="EMAIL ADDRESS"
        type="email"
        value={form.email}
        onChange={handleChange}
        required={{ error: fieldErrors.email }}
      />
    </div>
  );
}
