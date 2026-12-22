import { fmtDate } from './fmtDate';
import type { Client } from './types';

const LABEL_CLASS = 'font-condensed text-[0.7rem] tracking-button uppercase text-gold';
const BADGE_BASE =
  'inline-block w-fit py-1 px-3 text-[0.75rem] tracking-logo uppercase font-condensed';
const LINKED_CLASS = `${BADGE_BASE} text-success [border:1px_solid_rgba(74,_222,_128,_0.3)]`;
const UNLINKED_CLASS = `${BADGE_BASE} text-muted [border:1px_solid_var(--border)]`;

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div>
      <span className={LABEL_CLASS}>{label}</span>
      {children}
    </div>
  );
}

export default function ClientSummary({ client }: { client: Client }): React.JSX.Element {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))] gap-6 max-w-[900px] my-8 mx-0 p-8 bg-charcoal [border:1px_solid_var(--border)] [&_>_div]:flex [&_>_div]:flex-col [&_>_div]:gap-[0.4rem]">
      <Field label="Email">
        <span>{client.email}</span>
      </Field>
      <Field label="Phone">
        <span>{client.phone ?? '—'}</span>
      </Field>
      <Field label="Address">
        <span>{client.address ?? '—'}</span>
      </Field>
      <Field label="Client Since">
        <span>{fmtDate(client.created_at)}</span>
      </Field>
      <Field label="Portal Access">
        <span className={client.auth_user_id ? LINKED_CLASS : UNLINKED_CLASS}>
          {client.auth_user_id ? 'Linked' : 'Not linked'}
        </span>
      </Field>
    </div>
  );
}
