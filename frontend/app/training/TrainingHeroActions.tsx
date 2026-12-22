import { Button } from '@/components/ui/button';

export default function TrainingHeroActions(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button asChild variant="unstyled">
        <a className="btn-gold" href="/programs">
          Start Your Protocol
        </a>
      </Button>
      <Button asChild variant="unstyled">
        <a className="btn-outline" href="/about-me">
          Meet the Founder
        </a>
      </Button>
    </div>
  );
}
