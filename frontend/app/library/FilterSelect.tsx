import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  counts: Map<string, number>;
  onChange: (value: string) => void;
}

export default function FilterSelect({
  id,
  label,
  value,
  counts,
  onChange,
}: FilterSelectProps): React.JSX.Element {
  return (
    <NativeSelect
      unstyled
      id={id}
      aria-label={label}
      className="min-w-0 bg-black text-cream [border:1px_solid_var(--border)] py-[0.6rem] px-3 [font-family:inherit] text-[0.9rem] [font-weight:inherit] [font-style:inherit] [font-variant:inherit] [font-stretch:inherit] [line-height:inherit] flex-[1_1_150px] capitalize focus-visible:[outline:2px_solid_var(--gold)] focus-visible:outline-offset-[2px]"
      value={value}
      onChange={(ev) => onChange(ev.target.value)}
    >
      <NativeSelectOption unstyled value="">
        All {label.toLowerCase()}
      </NativeSelectOption>
      {[...counts.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([optionValue, n]) => (
          <NativeSelectOption unstyled key={optionValue} value={optionValue}>
            {optionValue} ({n})
          </NativeSelectOption>
        ))}
    </NativeSelect>
  );
}
