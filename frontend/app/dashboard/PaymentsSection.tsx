import { cardStyle } from './dashboardStyles';
import EmptyState from './EmptyState';
import PaymentHistoryTable from './PaymentHistoryTable';
import SectionHeading from './SectionHeading';
import type { PaymentRow } from './types';

export default function PaymentsSection({
  payments,
}: {
  payments: PaymentRow[];
}): React.JSX.Element {
  return (
    <section style={{ margin: '2.5rem 0' }}>
      <SectionHeading label="Billing" title="Payment History" />
      {payments.length === 0 ? (
        <div style={cardStyle}>
          <EmptyState text="No payments on file yet." />
        </div>
      ) : (
        <PaymentHistoryTable payments={payments} />
      )}
    </section>
  );
}
