import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import FieldError from '@/components/FieldError';

type ContactTextFieldProps = {
  name: string;
  label: string;
  placeholder: string;
  type: 'text' | 'tel' | 'email';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Present on required fields only: undefined omits aria-invalid and required. */
  required?: { error: string | undefined };
};

export default function ContactTextField({
  name,
  label,
  placeholder,
  type,
  value,
  onChange,
  required,
}: ContactTextFieldProps): React.JSX.Element {
  return (
    <div className="flex flex-col gap-2">
      <Label
        unstyled
        className="font-condensed text-[0.75rem] tracking-label uppercase text-gold"
        htmlFor={name}
      >
        {label}
      </Label>
      <Input
        unstyled
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="bg-charcoal [border:1px_solid_var(--border)] text-cream py-4 px-5 font-condensed text-[0.95rem] tracking-[0.05em] w-full [transition:border-color_0.2s] placeholder:text-muted focus:[outline:none] focus:border-gold"
        {...(required ? { 'aria-invalid': !!required.error, required: true } : {})}
      />
      {required?.error && <FieldError text={required.error} />}
    </div>
  );
}
