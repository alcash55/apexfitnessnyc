const FOUNDER_TIMELINE = [
  {
    year: 'UofM',
    title: 'University of Michigan — Kinesiology',
    body: 'Studied the science of human movement, exercise physiology, and strength adaptation. Built the academic foundation that every APEX protocol is written on.',
  },
  {
    year: '2021',
    title: 'Started Personal Training',
    body: 'Began coaching clients one-on-one, quickly specializing in men over 40 who were being failed by generic fitness programs not built for their biology.',
  },
  {
    year: '2025',
    title: 'Built the APEX System',
    body: 'APEX became a complete protocol: training, nutrition, recovery, and progression logic designed specifically for older men who want measurable body-composition change without guesswork.',
  },
  {
    year: '2026',
    title: 'Added Agentic AI Optimization',
    body: 'The system evolved from coaching logic into an adaptive engine. Logged lifts, bodyweight trends, and recovery signals now feed into a dashboard that recommends the next training block automatically.',
  },
];

export default function AboutTimelineEntries(): React.JSX.Element {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {FOUNDER_TIMELINE.map((item) => (
        <div
          key={item.year}
          style={{
            display: 'grid',
            gridTemplateColumns: '120px 1fr',
            gap: '1.5rem',
            borderBottom: '1px solid var(--border)',
            paddingBottom: '1.5rem',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: 'var(--gold)',
              lineHeight: 1,
            }}
          >
            {item.year}
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-condensed)',
                fontSize: '1rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginBottom: '0.65rem',
              }}
            >
              {item.title}
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
