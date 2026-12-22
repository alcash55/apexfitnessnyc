import { Check } from 'lucide-react';

import { PLANS, type Plan } from '@/lib/plans';
import MonthPlanLabel from '@/app/programs/MonthPlanLabel';
import ProgramsCta from '@/app/programs/ProgramsCta';
import ProgramsHeader from '@/app/programs/ProgramsHeader';

/**
 * Informational only — no prices, no checkout. Purchasing now happens
 * exclusively through the logged-in /payments page; this page exists to
 * describe what each month of the program covers for visitors deciding
 * whether to reach out.
 *
 * Pulls name/desc/features straight from lib/plans.ts's PLANS (the same
 * catalogue checkout still prices from) rather than duplicating that copy,
 * so this page can't drift out of sync with what the program actually
 * includes.
 */
const MONTH_PLAN_IDS = ['program-1-month', 'program-2-month', 'program-3-month'];
const monthPlans = MONTH_PLAN_IDS.map((id) => PLANS.find((p) => p.id === id)).filter(
  (p): p is NonNullable<typeof p> => p !== undefined,
);

const ADD_ON_PLAN_IDS = ['coaching-1-on-1', 'nutrition-custom'];
const addOnPlans = ADD_ON_PLAN_IDS.map((id) => PLANS.find((p) => p.id === id)).filter(
  (p): p is NonNullable<typeof p> => p !== undefined,
);

function PlanFeatureItem({ f }: { f: string }): React.JSX.Element {
  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem',
        fontSize: '0.95rem',
        color: 'var(--cream)',
      }}
    >
      <Check size={13} className="shrink-0 text-gold" aria-hidden="true" />
      {f}
    </li>
  );
}

function MonthPlanCard({ i, plan }: { i: number; plan: Plan }): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '3rem 2.5rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <MonthPlanLabel i={i} />
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.5rem',
          color: 'var(--cream)',
          marginBottom: '1rem',
          letterSpacing: '0.05em',
        }}
      >
        {plan.name}
      </h3>

      <p
        style={{
          color: 'rgba(240,235,224,0.6)',
          fontSize: '0.9rem',
          lineHeight: 1.6,
          paddingBottom: '2rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          marginBottom: '2rem',
        }}
      >
        {plan.desc}
      </p>

      <ul style={{ listStyle: 'none', flex: 1 }}>
        {plan.features.map((f, j) => (
          <PlanFeatureItem key={j} f={f} />
        ))}
      </ul>
    </div>
  );
}

function AddOnPlanCard({ plan }: { plan: Plan }): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '3rem 2.5rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.5rem',
          color: 'var(--cream)',
          marginBottom: '1rem',
          letterSpacing: '0.05em',
        }}
      >
        {plan.name}
      </h3>

      <p
        style={{
          color: 'rgba(240,235,224,0.6)',
          fontSize: '0.9rem',
          lineHeight: 1.6,
          paddingBottom: '2rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          marginBottom: '2rem',
        }}
      >
        {plan.desc}
      </p>

      <ul style={{ listStyle: 'none', flex: 1 }}>
        {plan.features.map((f, j) => (
          <PlanFeatureItem key={j} f={f} />
        ))}
      </ul>
    </div>
  );
}

export default function ProgramsPage(): React.JSX.Element {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        {/* Header */}
        <ProgramsHeader />

        {/* Program months */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {monthPlans.map((plan, i) => (
            <MonthPlanCard key={plan.id} i={i} plan={plan} />
          ))}
        </div>

        {/* Add-on services */}
        <div style={{ textAlign: 'center', margin: '5rem 0 2.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Also Available
          </div>
          <h3 className="section-h2" style={{ margin: '0.5rem 0', fontSize: '2rem' }}>
            Add-On Services
          </h3>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {addOnPlans.map((plan) => (
            <AddOnPlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {/* CTA */}
        <ProgramsCta />
      </div>
    </div>
  );
}
