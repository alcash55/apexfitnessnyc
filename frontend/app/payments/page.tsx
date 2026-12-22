import { pageMetadata } from '@/lib/metadata';
import { getSessionClaims } from '@/lib/auth';
import { getDb } from '@/lib/getDb';
import { relationName } from '@/lib/relationName';
import PaymentsNotice from './PaymentsNotice';
import PaymentsHeader from './PaymentsHeader';
import PaymentsStatusBanner from './PaymentsStatusBanner';
import CurrentProgramCard from './CurrentProgramCard';
import PlanOptions from './PlanOptions';
import PaymentHistory, { type PaymentRow } from './PaymentHistory';

export const metadata = pageMetadata({
  title: 'Payments | ApexFitnessNYC',
  description: 'Manage your APEX program payments and review your payment history.',
  path: '/payments',
  privatePage: true,
});

export const dynamic = 'force-dynamic';

/**
 * Authenticated client payments page: current program, a "Pay Now" flow
 * against the same plan catalogue as the public /programs page, and this
 * client's payment history. Protected by middleware.ts (any authenticated
 * user reaches here), but a signed-in account without a linked client
 * profile (claims.client_id === null) gets a clear message instead of a
 * crash — that's a real, expected state (e.g. an admin-only account).
 */
export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ paid?: string; checkout?: string }>;
}): Promise<React.JSX.Element> {
  const { paid, checkout } = await searchParams;
  const claims = await getSessionClaims();

  if (!claims) {
    return (
      <PaymentsNotice heading="Sign In Required" href="/login" linkLabel="Sign In">
        You need to be signed in to view this page.
      </PaymentsNotice>
    );
  }

  if (!claims.client_id) {
    return (
      <PaymentsNotice heading="No Client Profile Linked" href="/contact" linkLabel="Contact Us">
        This account isn&apos;t linked to a client profile, so there&apos;s nothing to bill here. If
        that&apos;s unexpected, get in touch and we&apos;ll sort it out.
      </PaymentsNotice>
    );
  }

  const db = getDb();

  const [{ data: client }, { data: payments }] = await Promise.all([
    db
      .from('clients')
      .select('current_offering_id, offerings!current_offering_id(name)')
      .eq('id', claims.client_id)
      .maybeSingle(),
    db
      .from('training_payments')
      .select('id, payment_date, amount_cents, note')
      .eq('client_id', claims.client_id)
      .order('payment_date', { ascending: false }),
  ]);

  const paymentRows: PaymentRow[] = payments ?? [];

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        <PaymentsHeader />
        <PaymentsStatusBanner paid={paid} checkout={checkout} />
        <CurrentProgramCard offeringName={relationName(client?.offerings)} />
        <PlanOptions />
        <PaymentHistory rows={paymentRows} />
      </div>
    </div>
  );
}
