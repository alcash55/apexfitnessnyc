import { Button } from '@/components/ui/button';
import CompareTable from '@/app/home/CompareTable';

export default function CompareSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">The Standard</div>
        <h2 id="why-apex-wins" className="section-h2">
          Why APEX Wins
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          Stop wasting time on generic apps or overpriced trainers who just count your reps. Look at
          the data.
        </p>
        <CompareTable />
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Button asChild variant="unstyled">
            <a className="btn-gold" href="/programs">
              Choose Your Protocol
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
