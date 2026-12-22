import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import FieldError from '@/components/FieldError';

export const LABEL_CLASS = 'font-condensed text-[0.75rem] tracking-label uppercase text-gold';

export const INPUT_CLASS =
  'bg-charcoal [border:1px_solid_var(--border)] text-cream py-4 px-5 font-condensed text-[0.95rem] tracking-[0.05em] w-full [transition:border-color_0.2s] placeholder:text-muted focus:[outline:none] focus:border-gold disabled:text-muted disabled:cursor-not-allowed';

export const INPUT_CLASS_BASIC =
  'bg-charcoal [border:1px_solid_var(--border)] text-cream py-4 px-5 font-condensed text-[0.95rem] tracking-[0.05em] w-full [transition:border-color_0.2s] placeholder:text-muted focus:[outline:none] focus:border-gold';

export const INPUT_CLASS_COMPACT =
  'bg-charcoal [border:1px_solid_var(--border)] text-cream py-[0.85rem] px-[1.1rem] font-condensed text-[0.95rem] tracking-[0.05em] w-full [transition:border-color_0.2s] placeholder:text-muted focus:[outline:none] focus:border-gold';

type FormFieldProps = Omit<React.ComponentProps<typeof Input>, 'className' | 'unstyled' | 'id'> & {
  id: string;
  label: string;
  inputClassName: string;
  error?: string | undefined;
  hint?: string;
};

/** Label, unstyled input and optional error or hint, stacked the way the site forms use them. */
export default function FormField({
  id,
  label,
  inputClassName,
  error,
  hint,
  ...inputProps
}: FormFieldProps): React.JSX.Element {
  return (
    <div className="flex flex-col gap-2">
      <Label unstyled className={LABEL_CLASS} htmlFor={id}>
        {label}
      </Label>
      <Input unstyled id={id} className={inputClassName} {...inputProps} />
      {error && <FieldError text={error} />}
      {hint && <span className="text-muted text-[0.8rem]">{hint}</span>}
    </div>
  );
}
