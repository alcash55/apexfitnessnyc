import { ChevronDown } from 'lucide-react';
import HeroContent from '@/app/home/HeroContent';

export default function HeroSection(): React.JSX.Element {
  return (
    <section
      style={{
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 5vw',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <HeroContent />
      <a
        href="#ticker"
        aria-label="Scroll to the next section"
        className="animate-scroll-hint"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '5vw',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontFamily: 'var(--font-condensed)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
      >
        <ChevronDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
