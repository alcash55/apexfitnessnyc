import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import type { Dispatch, SetStateAction } from 'react';

const MONTHS = [
  {
    label: 'Month 1 — Foundation',
    days: [
      { day: 'DAY 1', title: 'Push — Chest & Triceps' },
      { day: 'DAY 2', title: 'Pull — Back & Biceps' },
      { day: 'DAY 3', title: 'Legs — Quads & Calves' },
      { day: 'DAY 4', title: 'Upper — Chest & Back Volume' },
      { day: 'DAY 5', title: 'Posterior — Hamstrings & Core' },
    ],
  },
  {
    label: 'Month 2 — Accelerate',
    days: [
      { day: 'DAY 1', title: 'Strength + MetCon — Full Body Power' },
      { day: 'DAY 2', title: 'Aerobic Base — Mitochondrial Density' },
      { day: 'DAY 3', title: 'Hypertrophy — Shoulders & Arms' },
      { day: 'DAY 4', title: 'Athletic — Leg Power Endurance' },
      { day: 'DAY 5', title: 'The Furnace — Benchmark Circuit' },
    ],
  },
  {
    label: 'Month 3 — Peak',
    days: [
      { day: 'DAY 1', title: 'Max Upper — Heavy Tension' },
      { day: 'DAY 2', title: 'Slow Legs — Eccentric Control' },
      { day: 'DAY 3', title: 'Mobility & Core — Joint Bulletproofing' },
      { day: 'DAY 4', title: 'Pump Matrix — Blood Flow' },
      { day: 'DAY 5', title: 'Functional Output — Dynamic Carry' },
    ],
  },
];

function MonthTab({
  index,
  label,
  isActive,
}: {
  index: number;
  label: string;
  isActive: boolean;
}): React.JSX.Element {
  return (
    <TabsTrigger
      unstyled
      value={String(index)}

      style={{
        fontFamily: 'var(--font-condensed)',
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontSize: '0.82rem',
        padding: '0.6rem 1.4rem',
        border: isActive ? '2px solid var(--gold)' : '1px solid var(--border)',
        background: isActive ? 'var(--gold-dim)' : 'transparent',
        color: isActive ? 'var(--gold)' : 'var(--muted)',
        transition: 'all 0.2s',
      }}
    >
      {label}
    </TabsTrigger>
  );
}

function DayCard({ day, title }: { day: string; title: string }): React.JSX.Element {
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
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '0.4rem',
        }}
      >
        {day}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontWeight: 700,
          fontSize: '0.95rem',
          color: 'var(--cream)',
          marginBottom: '1rem',
          lineHeight: 1.3,
        }}
      >
        {title}
      </div>
      <ul
        style={{
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
        }}
      ></ul>
    </Card>
  );
}

export default function TrainingTabs({
  activeMonth,
  setActiveMonth,
}: {
  activeMonth: number;
  setActiveMonth: Dispatch<SetStateAction<number>>;
}): React.JSX.Element {
  return (
    <Tabs
      unstyled
      value={String(activeMonth)}
      onValueChange={(value) => setActiveMonth(Number(value))}
    >
      <TabsList
        unstyled
        style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}
      >
        {MONTHS.map((m, i) => (
          <MonthTab key={i} index={i} label={m.label} isActive={activeMonth === i} />
        ))}
      </TabsList>
      <TabsContent
        unstyled
        value={String(activeMonth)}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        {MONTHS[activeMonth].days.map((d, i) => (
          <DayCard key={i} day={d.day} title={d.title} />
        ))}
      </TabsContent>
    </Tabs>
  );
}
