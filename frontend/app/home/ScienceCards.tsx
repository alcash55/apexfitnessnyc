const SCIENCE = [
  {
    num: '01',
    title: 'Testosterone Decline: 1–2% Per Year',
    body: "After 40, men lose testosterone at 1–2% annually. By 55, many have 30–40% less than their peak. This drives fat gain (especially visceral), muscle loss, low energy, and reduced motivation. APEX training is specifically designed around compound lifts, sprint intervals, and sleep protocols that maximize the body's natural testosterone production. No pharmaceuticals.",
  },
  {
    num: '02',
    title: 'Sarcopenia: The Silent Enemy',
    body: 'After 50, men lose 1–2% of muscle mass per year without resistance training. This reduces metabolic rate, increases injury risk, and creates the "skinny fat" physique. APEX\'s progressive overload program directly counteracts sarcopenia by stimulating muscle protein synthesis through leucine-triggering protein targets and mechanical load.',
  },
  {
    num: '03',
    title: 'Insulin Sensitivity Drops After 40',
    body: 'Carbohydrate tolerance decreases significantly with age. Eating carbs the same way you did at 30 leads to fat storage, energy crashes, and prediabetes risk. APEX nutrition times carbohydrates precisely around training windows and eliminates them at night. That matches food to the biological clock of the aging male metabolism.',
  },
  {
    num: '04',
    title: "Recovery Takes Longer. That's OK.",
    body: "After 40, cortisol clearance slows and mTOR signaling (muscle repair) takes 20–40% longer than in younger men. Generic programs ignore this and lead to chronic injury. APEX builds in mandatory recovery days, periodizes intensity across 3-week cycles, and programs sleep as a training variable. That's exactly what it is.",
  },
  {
    num: '05',
    title: 'Inflammation: The Root of "Feeling Old"',
    body: "Chronic low-grade inflammation has a name: inflammaging. It's the primary driver of fatigue, joint pain, slow recovery, and disease risk in men over 40. APEX's anti-inflammatory nutrition protocol (Omega-3s, turmeric, Mediterranean-style eating) directly targets this mechanism, often producing dramatic changes in how members feel within the first 2 weeks.",
  },
];

export default function ScienceCards(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      {SCIENCE.map((s) => (
        <div
          key={s.num}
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
            {s.num}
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
              {s.title}
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{s.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
