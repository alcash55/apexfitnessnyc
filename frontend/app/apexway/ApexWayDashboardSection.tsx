import { Button } from '@/components/ui/button';
import ApexWayDashboardPanel from '@/app/apexway/ApexWayDashboardPanel';

export default function ApexWayDashboardSection(): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner" style={{ paddingTop: '3rem' }}>
        {/* Dashboard toggle */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem' }}>
          <Button
            variant="unstyled"
            style={{
              fontFamily: 'var(--font-condensed)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontSize: '0.82rem',
              padding: '0.65rem 1.75rem',
              border: '2px solid var(--gold)',
              background: 'var(--gold-dim)',
              color: 'var(--gold)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Curriculum View
          </Button>
        </div>

        <ApexWayDashboardPanel />
      </div>
    </section>
  );
}
