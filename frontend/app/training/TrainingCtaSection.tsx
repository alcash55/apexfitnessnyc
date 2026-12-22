import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function TrainingCtaSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div
        className="section-inner"
        style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}
      >
        <div className="section-label" style={{ justifyContent: 'center' }}>
          Ready?
        </div>
        <h2 id="cta" className="section-h2" style={{ marginBottom: '1.5rem' }}>
          The Next 90 Days Are Yours.
        </h2>
        <p
          className="section-sub"
          style={{ margin: '0 auto 3rem', textAlign: 'center', maxWidth: 500 }}
        >
          The program is waiting. Your biology is ready. The only thing left is the decision.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button asChild variant="unstyled">
            <a className="btn-gold" href="/programs">
              Choose Your Protocol{' '}
              <ArrowRight size={16} className="inline-block align-middle" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="unstyled">
            <Link className="btn-outline" href="/#why-40-is-different">
              See The Method
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
