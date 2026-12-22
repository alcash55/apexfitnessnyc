import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function ApexWayCtaSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div
        className="section-inner"
        style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}
      >
        <div className="section-label" style={{ justifyContent: 'center' }}>
          Ready to Start?
        </div>
        <h2 id="cta" className="section-h2" style={{ marginBottom: '1.5rem' }}>
          If Not Now, When?
        </h2>
        <p
          className="section-sub"
          style={{ margin: '0 auto 3rem', textAlign: 'center', maxWidth: 520 }}
        >
          You&apos;ve read the science. You&apos;ve seen the system. The only question is whether
          you&apos;re going to do something about it. The next 90 days are going to pass regardless.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button asChild variant="unstyled">
            <a className="btn-gold" href="/programs">
              Choose Your Protocol{' '}
              <ArrowRight size={16} className="inline-block align-middle" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="unstyled">
            <Link className="btn-outline" href="/">
              See The Method
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
