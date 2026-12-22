import ContactTextField from '@/app/contact/ContactTextField';
import type { UseContactResult } from './useContact';

export default function ContactNameFields({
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
        name="firstName"
        label="First Name"
        placeholder="FIRST NAME"
        type="text"
        value={form.firstName}
        onChange={handleChange}
        required={{ error: fieldErrors.firstName }}
      />
      <ContactTextField
        name="lastName"
        label="Last Name"
        placeholder="LAST NAME"
        type="text"
        value={form.lastName}
        onChange={handleChange}
        required={{ error: fieldErrors.lastName }}
      />
    </div>
  );
}
