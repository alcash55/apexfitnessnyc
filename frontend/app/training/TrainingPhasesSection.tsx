import TrainingPhaseCards from '@/app/training/TrainingPhaseCards';

export default function TrainingPhasesSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">The System</div>
        <h2 id="three-phases" className="section-h2">
          Three Phases. One Protocol.
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          Each phase builds directly on the last. There is no skipping ahead and no wasted weeks.
        </p>
        <TrainingPhaseCards />
      </div>
    </section>
  );
}
