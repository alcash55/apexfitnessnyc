import { useEffect, useRef, useState } from 'react';

function Counter({
  target,
  suffix = '',
  prefix = '',
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = Math.ceil(target / 60);
      const t = setInterval(() => {
        start = Math.min(start + step, target);
        setVal(start);
        if (start >= target) clearInterval(t);
      }, 20);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    val: 97,
    suffix: '%',
    label: 'Completion Rate',
    sub: 'vs. 22% industry average for fitness programs',
  },
  {
    val: 22,
    suffix: 'lb',
    label: 'Avg. Fat Loss',
    sub: 'Average across 90-day program completers',
  },
];

function StatItem({ stat }: { stat: (typeof STATS)[number] }): React.JSX.Element {
  return (
    <div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
          color: 'var(--gold)',
          lineHeight: 1,
        }}
      >
        <Counter target={stat.val} suffix={stat.suffix ?? ''} />
      </div>
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--cream)',
          marginTop: '0.5rem',
          marginBottom: '0.25rem',
          fontSize: '0.9rem',
        }}
      >
        {stat.label}
      </div>
      <div style={{ color: 'var(--muted)', fontSize: '0.82rem', lineHeight: 1.5 }}>{stat.sub}</div>
    </div>
  );
}

export default function StatsGrid(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '3rem',
      }}
    >
      {STATS.map((s, i) => (
        <StatItem key={i} stat={s} />
      ))}
    </div>
  );
}
