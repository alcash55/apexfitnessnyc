import ApexWayStatCard from '@/app/apexway/ApexWayStatCard';
import ApexWayHeroCopy from '@/app/apexway/ApexWayHeroCopy';

export default function ApexWayHeroSection(): React.JSX.Element {
  return (
    <section
      className="section"
      style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center' }}
    >
      <div
        className="section-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
        }}
      >
        <ApexWayHeroCopy />

        {/* Stat card column */}
        <ApexWayStatCard />
      </div>
    </section>
  );
}
