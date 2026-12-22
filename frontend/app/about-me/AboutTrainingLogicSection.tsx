import { Card } from '@/components/ui/card';

const TRAINING_BLOCKS = [
  {
    phase: 'Month 1',
    title: 'Foundation and Joint Prep',
    detail:
      'Controlled eccentrics, machine-supported compound work, and baseline movement quality build resilience before heavier loading begins.',
  },
  {
    phase: 'Month 2',
    title: 'Acceleration and Hormonal Output',
    detail:
      'Trap bar strength, sled work, rowing, and sprint intervals raise work capacity while preserving joints and recovery bandwidth.',
  },
  {
    phase: 'Month 3',
    title: 'Peak Output and Longevity',
    detail:
      'Heavier tension, strategic carries, and mobility-focused support work turn the previous eight weeks into visible performance change.',
  },
];

function AboutTrainingBlock({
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
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontSize: '0.72rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '0.6rem',
        }}
      >
        {block.phase}
      </div>
      <h3
        style={{
          fontFamily: 'var(--font-condensed)',
          fontSize: '1rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--cream)',
          marginBottom: '0.85rem',
        }}
      >
        {block.title}
      </h3>
      <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{block.detail}</p>
    </Card>
  );
}

export default function AboutTrainingLogicSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">Training + AI</div>
        <h2 id="training-logic" className="section-h2">
          The Program Logic Behind The Dashboard.
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          Three phases, twelve weeks, one system. Every block builds on the last to produce
          measurable body-composition change without destroying your joints.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2rem',
          }}
        >
          {TRAINING_BLOCKS.map((block) => (
            <AboutTrainingBlock key={block.phase} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}
