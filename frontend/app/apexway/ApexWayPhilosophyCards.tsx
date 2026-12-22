import { Card } from '@/components/ui/card';
import { ChartColumn, Dna, Shield, Zap } from 'lucide-react';

const PHILOSOPHY = [
  {
    icon: Zap,
    title: 'Precision Over Volume',
    body: 'More is not better. The right stimulus, at the right time, with the right recovery: that is the equation. Every APEX session is engineered for maximum hormonal return with zero wasted effort.',
  },
  {
    icon: Dna,
    title: 'Biology-First Programming',
    body: 'Your physiology at 55 is not a limitation. It is a specification sheet. APEX is written to that spec. It is not adapted from a program designed for a 22-year-old who can recover overnight.',
  },
  {
    icon: ChartColumn,
    title: 'Data Drives Decisions',
    body: 'Subjective feel is not a protocol. APEX tracks body composition, strength output, and recovery markers. The Agentic Engine then synthesizes that data into your next optimized training block.',
  },
  {
    icon: Shield,
    title: 'Joint Longevity Is Non-Negotiable',
    body: 'You cannot build the body you want if your knees, shoulders, or lower back are always compromised. APEX uses trap bar variations, controlled eccentrics, and mandatory mobility work to make you bulletproof for the long game.',
  },
];

export default function ApexWayPhilosophyCards(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
      }}
    >
      {PHILOSOPHY.map((p, i) => (
        <Card
          unstyled
          key={i}
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            padding: '2.5rem 2rem',
          }}
        >
          <p.icon size={32} className="mb-5 text-gold" aria-hidden="true" />
          <h3
            style={{
              fontFamily: 'var(--font-condensed)',
              fontWeight: 700,
              fontSize: '1.05rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              marginBottom: '1rem',
            }}
          >
            {p.title}
          </h3>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.92rem' }}>{p.body}</p>
        </Card>
      ))}
    </div>
  );
}
