import StatsGrid from '@/app/home/StatsGrid';

export default function StatsSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <StatsGrid />
      </div>
    </section>
  );
}
