const APEX_WAY_STATS = [
  {
    val: '10+',
    label: 'Years Coaching Men 40–70',
    sub: 'Exclusively NYC-based clientele',
  },
  { val: '22 lbs', label: 'Average Fat Loss', sub: 'Across 90-day program cohort' },
];

function ApexWayStat({ s }: { s: (typeof APEX_WAY_STATS)[number] }): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '1.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.5rem',
          color: 'var(--gold)',
          lineHeight: 1,
          minWidth: '5rem',
        }}
      >
        {s.val}
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--font-condensed)',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--cream)',
            fontSize: '0.88rem',
          }}
        >
          {s.label}
        </div>
        <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '0.2rem' }}>
          {s.sub}
        </div>
      </div>
    </div>
  );
}

export default function ApexWayStatCard(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {APEX_WAY_STATS.map((s, i) => (
        <ApexWayStat key={i} s={s} />
      ))}
    </div>
  );
}
