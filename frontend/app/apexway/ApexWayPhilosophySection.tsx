import ApexWayPhilosophyCards from '@/app/apexway/ApexWayPhilosophyCards';

export default function ApexWayPhilosophySection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">The Method</div>
        <h2 id="philosophy" className="section-h2">
          The Four Pillars
          <br />
          of APEX.
        </h2>
        <p className="section-sub" style={{ marginBottom: '4rem' }}>
          Every decision in APEX training traces back to one of four core principles. No fluff. No
          filler. Just the mechanics of lasting physical transformation.
        </p>
        <ApexWayPhilosophyCards />
      </div>
    </section>
  );
}
