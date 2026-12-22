import { Button } from '@/components/ui/button';

export default function HeroButtons(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button asChild variant="unstyled">
        <a className="btn-gold" href="/programs">
          Start Your Transformation
        </a>
      </Button>
      <Button asChild variant="unstyled">
        <a className="btn-outline" href="/training">
          See Real Results
        </a>
      </Button>
    </div>
  );
}
