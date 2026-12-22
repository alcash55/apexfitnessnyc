import HeroButtons from '@/app/home/HeroButtons';
import HeroHeadline from '@/app/home/HeroHeadline';

export default function HeroContent(): React.JSX.Element {
  return (
    <div style={{ maxWidth: 1300, margin: '0 auto', width: '100%' }}>
      <p
        style={{
          fontFamily: 'var(--font-condensed)',
          fontSize: '0.8rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '1.5rem',
        }}
      >
        New York City · Men 40–70 · Est. 2025
      </p>
      <HeroHeadline />
      <p
        style={{
          color: 'var(--text)',
          fontSize: '1.1rem',
          lineHeight: 1.7,
          maxWidth: 560,
          marginBottom: '2.5rem',
        }}
      >
        NYC&apos;s fitness system engineered exclusively for men 40+. Precision training,
        hormone-optimized nutrition, and a documented 90-day body transformation
        <em style={{ color: 'var(--gold)', fontStyle: 'normal' }}>.</em>
      </p>
      <HeroButtons />
    </div>
  );
}
