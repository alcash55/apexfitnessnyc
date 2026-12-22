import FormField, { INPUT_CLASS } from '@/components/FormField';

// A type alias, not an interface, so it is assignable to a JSON body.
export type AccountFormValues = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
};

interface AccountFieldsProps {
  form: AccountFormValues;
  fieldErrors: Record<string, string>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ROW_CLASS = 'grid grid-cols-[1fr_1fr] gap-8 mobile-down:grid-cols-[1fr] mobile-down:gap-6';

function NameRow({ form, fieldErrors, onChange }: AccountFieldsProps): React.JSX.Element {
  return (
    <div className={ROW_CLASS}>
      <FormField
        id="firstName"
        name="firstName"
        type="text"
        label="First Name"
        inputClassName={INPUT_CLASS}
        value={form.firstName}
        onChange={onChange}
        aria-invalid={!!fieldErrors.firstName}
        error={fieldErrors.firstName}
        required
      />
      <FormField
        id="lastName"
        name="lastName"
        type="text"
        label="Last Name"
        inputClassName={INPUT_CLASS}
        value={form.lastName}
        onChange={onChange}
        aria-invalid={!!fieldErrors.lastName}
        error={fieldErrors.lastName}
        required
      />
    </div>
  );
}

function ContactRow({
  form,
  email,
  fieldErrors,
  onChange,
}: AccountFieldsProps & { email: string }): React.JSX.Element {
  return (
    <div className={ROW_CLASS}>
      <FormField
        id="phone"
        name="phone"
        type="tel"
        label="Phone Number"
        inputClassName={INPUT_CLASS}
        value={form.phone}
        onChange={onChange}
        aria-invalid={!!fieldErrors.phone}
        error={fieldErrors.phone}
      />
      <FormField
        id="email"
        name="email"
        type="email"
        label="Email Address"
        inputClassName={INPUT_CLASS}
        value={email}
        hint="Contact us to change the email on your login."
        disabled
        readOnly
      />
    </div>
  );
}

export default function AccountFields({
  email,
  ...props
}: AccountFieldsProps & { email: string }): React.JSX.Element {
  const { form, fieldErrors, onChange } = props;
  return (
    <>
      <NameRow {...props} />
      <ContactRow email={email} {...props} />
      <FormField
        id="address"
        name="address"
        type="text"
        label="Address"
        inputClassName={INPUT_CLASS}
        value={form.address}
        onChange={onChange}
        aria-invalid={!!fieldErrors.address}
        error={fieldErrors.address}
      />
    </>
  );
}
