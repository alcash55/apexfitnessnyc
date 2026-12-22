import { Card } from '@/components/ui/card';

const TRAINING_PHASES = [
  {
    phase: 'Month 1',
    title: 'Foundation & Joint Prep',
    detail:
      'Machine-based compound lifts, controlled eccentrics, 3×10 rep ranges. Building the armor before loading the cannon.',
  },
  {
    phase: 'Month 2',
    title: 'Accelerate & MetCon',
    detail:
      'Trap bar strength + sprint metabolic conditioning. Assault bike, sled, and rowing ergo work to spike testosterone naturally.',
  },
  {
    phase: 'Month 3',
    title: 'Peak Output & Longevity',
    detail:
      'Heavy tension loads, eccentric control techniques, and a Functional Output day that proves the system worked from Day 1.',
  },
];

function TrainingPhaseCard({
  block,
}: {
  block: { phase: string; title: string; detail: string };
}): React.JSX.Element {
  return (
    <Card
      unstyled
      style={{
        background: 'var(--card)',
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
      <h3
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
        {block.title}
      </h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.75 }}>{block.detail}</p>
    </Card>
  );
}

export default function TrainingPhaseCards(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem',
      }}
    >
      {TRAINING_PHASES.map((block) => (
        <TrainingPhaseCard key={block.phase} block={block} />
      ))}
    </div>
  );
}
