import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function ApexWayHeroCopy(): React.JSX.Element {
  return (
    <div>
      <div className="section-label">The Founder</div>
      <h1
        id="hero"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3.5rem, 6vw, 6rem)',
          lineHeight: 0.95,
          color: 'var(--cream)',
          letterSpacing: '0.02em',
          marginBottom: '2rem',
        }}
      >
        BUILT THIS
        <br />
        FOR YOU.
        <br />
        <span style={{ color: 'var(--gold)' }}>BECAUSE</span>
        <br />I LIVED IT.
      </h1>
      <p
        style={{
          color: 'var(--muted)',
          fontSize: '1rem',
          lineHeight: 1.8,
          maxWidth: 480,
          marginBottom: '2.5rem',
        }}
      >
        I spent years watching the fitness industry ignore the men who needed it most: the
        50-year-old banker with bad knees, the 62-year-old executive who hadn&apos;t trained in a
        decade, the 48-year-old who kept getting hurt following programs designed for someone half
        his age. I built APEX to fix that. Real science, real precision, a system that actually
        respects your biology.
      </p>
      <Button asChild variant="unstyled">
        <a className="btn-gold" href="/programs">
          Start Your Protocol{' '}
          <ArrowRight size={16} className="inline-block align-middle" aria-hidden="true" />
        </a>
      </Button>
    </div>
  );
}
