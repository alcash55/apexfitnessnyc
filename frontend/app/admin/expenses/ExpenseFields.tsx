import FormField, { INPUT_CLASS_COMPACT } from '@/components/FormField';

// A type alias, not an interface, so it stays assignable to a JSON body.
export type ExpenseFormValues = {
  expenseDate: string;
  amount: string;
  category: string;
  description: string;
};

interface ExpenseFieldsProps {
  form: ExpenseFormValues;
  fieldErrors: Record<string, string>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const ROW_CLASS = 'grid grid-cols-[1fr_1fr] gap-6 mobile-down:grid-cols-[1fr] mobile-down:gap-4';

function DateAmountRow({ form, fieldErrors, onChange }: ExpenseFieldsProps): React.JSX.Element {
  return (
    <div className={ROW_CLASS}>
      <FormField
        id="expenseDate"
        name="expenseDate"
        type="date"
        label="Date"
        inputClassName={INPUT_CLASS_COMPACT}
        value={form.expenseDate}
        onChange={onChange}
        aria-invalid={!!fieldErrors.expense_date}
        error={fieldErrors.expense_date}
        required
      />
      <FormField
        id="amount"
        name="amount"
        type="number"
        label="Amount (USD)"
        min="0.01"
        step="0.01"
        placeholder="0.00"
        inputClassName={INPUT_CLASS_COMPACT}
        value={form.amount}
        onChange={onChange}
        aria-invalid={!!fieldErrors.amount_cents}
        error={fieldErrors.amount_cents}
        required
      />
    </div>
  );
}

function CategoryDescriptionRow({
  form,
  onChange,
}: Pick<ExpenseFieldsProps, 'form' | 'onChange'>): React.JSX.Element {
  return (
    <div className={ROW_CLASS}>
      <FormField
        id="category"
        name="category"
        type="text"
        label="Category"
        placeholder="e.g. Rent, Equipment"
        inputClassName={INPUT_CLASS_COMPACT}
        value={form.category}
        onChange={onChange}
      />
      <FormField
        id="description"
        name="description"
        type="text"
        label="Description"
        placeholder="Optional notes"
        inputClassName={INPUT_CLASS_COMPACT}
        value={form.description}
        onChange={onChange}
      />
    </div>
  );
}

export default function ExpenseFields(props: ExpenseFieldsProps): React.JSX.Element {
  return (
    <>
      <DateAmountRow {...props} />
      <CategoryDescriptionRow form={props.form} onChange={props.onChange} />
    </>
  );
}
