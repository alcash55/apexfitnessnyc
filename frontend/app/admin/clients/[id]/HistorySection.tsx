import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table';

interface HistorySectionProps {
  title: string;
  emptyText: string;
  isEmpty: boolean;
  columns: string[];
  children: React.ReactNode;
}

const TABLE_CLASS =
  'w-full border-collapse text-[0.9rem] [border:1px_solid_var(--border)] [&_th]:text-left [&_th]:font-condensed [&_th]:text-[0.75rem] [&_th]:tracking-button [&_th]:uppercase [&_th]:text-gold [&_th]:py-[0.85rem] [&_th]:px-5 [&_th]:[border-bottom:1px_solid_var(--border)] [&_th]:bg-charcoal [&_td]:py-[0.85rem] [&_td]:px-5 [&_td]:[border-bottom:1px_solid_var(--border)] [&_td]:text-text [&_tr:last-child_td]:[border-bottom:none]';

export default function HistorySection({
  title,
  emptyText,
  isEmpty,
  columns,
  children,
}: HistorySectionProps): React.JSX.Element {
  return (
    <section className="mb-12">
      <h3 className="font-condensed tracking-[0.1em] uppercase text-cream text-[1rem] mb-4">
        {title}
      </h3>
      {isEmpty ? (
        <p className="text-muted text-[0.9rem]">{emptyText}</p>
      ) : (
        <Table unstyled className={TABLE_CLASS}>
          <TableHeader unstyled>
            <TableRow unstyled>
              {columns.map((column) => (
                <TableHead unstyled key={column}>
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody unstyled>{children}</TableBody>
        </Table>
      )}
    </section>
  );
}
