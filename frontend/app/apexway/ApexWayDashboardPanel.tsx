const APEX_WAY_PHASES = [
  {
    phase: 'Month 1 — Foundation',
    focus: 'Joint Prep & Baseline Strength',
    detail:
      'Machine-based compound lifts, controlled eccentrics, 3×10 rep ranges. Building the armor before loading the cannon.',
  },
  {
    phase: 'Month 2 — Accelerate',
    focus: 'MetCon & Hormonal Output',
    detail:
      'Trap bar strength + sprint metabolic conditioning. Assault bike, sled, and rowing ergo work to spike testosterone naturally.',
  },
  {
    phase: 'Month 3 — Peak',
    focus: 'Max Output & Longevity',
    detail:
      'Heavy tension loads, eccentric control techniques, and a Functional Output day that proves the system worked from Day 1.',
  },
];

function ApexWayDashboardPhase({
  block,
}: {
  block: (typeof APEX_WAY_PHASES)[number];
}): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid var(--border)',
        padding: '2rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontSize: '0.72rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '0.5rem',
        }}
      >
        {block.phase}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontWeight: 700,
          fontSize: '1rem',
          color: 'var(--cream)',
          marginBottom: '1rem',
          letterSpacing: '0.04em',
          lineHeight: 1.3,
        }}
      >
        {block.focus}
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>{block.detail}</p>
    </div>
  );
}

export default function ApexWayDashboardPanel(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem',
      }}
    >
      {APEX_WAY_PHASES.map((block, i) => (
        <ApexWayDashboardPhase key={i} block={block} />
      ))}
    </div>
  );
}
