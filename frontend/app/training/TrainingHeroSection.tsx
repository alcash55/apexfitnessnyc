import TrainingHeroActions from '@/app/training/TrainingHeroActions';

export default function TrainingHeroSection(): React.JSX.Element {
  return (
    <section
      className="section"
      style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center' }}
    >
      <div className="section-inner">
        <div className="section-label">The Program</div>
        <h1
          id="hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
            lineHeight: 0.92,
            letterSpacing: '0.03em',
            color: 'var(--cream)',
            marginBottom: '1.5rem',
          }}
        >
          BUILT FOR YOUR
          <br />
          BIOLOGY.
          <br />
          <span style={{ color: 'var(--gold)' }}>NOT THEIRS.</span>
        </h1>
        <p
          style={{
            color: 'var(--text)',
            fontSize: '1rem',
            lineHeight: 1.8,
            maxWidth: 600,
            marginBottom: '2.5rem',
          }}
        >
          The APEX training system is a 3-month, phase-based protocol engineered around male aging
          physiology. Every session accounts for your hormones, joint health, and recovery capacity.
          It&apos;s built for your body, not an athlete half your age.
        </p>
        <TrainingHeroActions />
      </div>
    </section>
  );
}
