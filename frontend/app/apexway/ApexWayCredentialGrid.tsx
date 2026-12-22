const CREDENTIALS = [
  {
    num: '01',
    title: 'Certified Strength & Conditioning Specialist (CSCS)',
    body: 'The gold standard in performance coaching. Earned through rigorous study of biomechanics, exercise physiology, and periodization science, and applied specifically to the hormonal and musculoskeletal realities of men 40+.',
  },
  {
    num: '02',
    title: 'Precision Nutrition Certified Coach',
    body: 'Trained in the science of hormone-optimized eating for the aging male. Carb timing, leucine thresholds, and anti-inflammatory protocols are core tools, not buzzwords.',
  },
  {
    num: '03',
    title: '5+ Years Coaching Men 40+ in NYC',
    body: 'Over five years spent exclusively coaching the demographic most underserved by the fitness industry.',
  },
  {
    num: '04',
    title: 'Applied Endocrinology & Longevity Research',
    body: 'Deep study of the clinical research on testosterone decline, sarcopenia, inflammaging, and metabolic shifts after 40. The APEX system is built on peer-reviewed science, not gym folklore.',
  },
];

export default function ApexWayCredentialGrid(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {CREDENTIALS.map((c) => (
        <div
          key={c.num}
          style={{
            display: 'grid',
            gridTemplateColumns: '80px 1fr',
            gap: '2rem',
            padding: '2.5rem 0',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              color: 'var(--gold)',
              opacity: 0.6,
              lineHeight: 1,
            }}
          >
            {c.num}
          </span>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-condensed)',
                fontWeight: 700,
                fontSize: '1.1rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginBottom: '0.75rem',
              }}
            >
              {c.title}
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{c.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
