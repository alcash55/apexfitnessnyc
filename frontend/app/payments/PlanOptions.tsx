import { PLANS, formatDollars, type Plan } from '@/lib/plans';
import PayButton from './pay-button';
import { subheadingStyle } from './paymentStyles';

function PlanOption({ plan }: { plan: Plan }): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: plan.highlight ? '2px solid var(--gold)' : '1px solid var(--border)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem',
          color: plan.highlight ? 'var(--gold)' : 'var(--cream)',
          marginBottom: '0.5rem',
        }}
      >
        {plan.name}
      </h4>
      <p style={{ color: 'var(--cream)', fontSize: '1.5rem', marginBottom: '1rem' }}>
        ${formatDollars(plan.amount)}
      </p>
      <p
        style={{
          color: 'var(--muted)',
          fontSize: '0.85rem',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
          flex: 1,
        }}
      >
        {plan.desc}
      </p>
      <PayButton planId={plan.id} highlight={plan.highlight} />
    </div>
  );
}

export default function PlanOptions(): React.JSX.Element {
  return (
    <div style={{ marginBottom: '4rem' }}>
      <h3 style={subheadingStyle}>Make a Payment</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {PLANS.map((plan) => (
          <PlanOption key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}
