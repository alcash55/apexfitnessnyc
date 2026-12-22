import MetricsGrid from '@/app/home/MetricsGrid';

export default function MetricsSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">Program Performance vs. Industry</div>
        <MetricsGrid />
      </div>
    </section>
  );
}
