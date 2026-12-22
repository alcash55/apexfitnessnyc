export default function AboutHeroPortrait(): React.JSX.Element {
  return (
    <div
      style={{
        background: 'linear-gradient(180deg, rgba(200, 168, 75, 0.1), rgba(17, 24, 39, 0.9))',
        border: '1px solid rgba(200, 168, 75, 0.2)',
        padding: '2rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          fontSize: '0.78rem',
          marginBottom: '1rem',
        }}
      >
        Operator Summary
      </div>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {[
          '5+ years coaching men in high-performance environments',
          'Programming built around male aging physiology',
          'Training, nutrition, recovery, and progression in one system',
          // 'Agentic AI dashboard layered into the coaching workflow',
        ].map((item) => (
          <div
            key={item}
            style={{
              border: '1px solid var(--border)',
              background: 'rgba(5, 8, 16, 0.5)',
              padding: '1rem 1.1rem',
              color: 'var(--text)',
              lineHeight: 1.6,
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
