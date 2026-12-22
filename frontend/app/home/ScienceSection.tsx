import ScienceCards from '@/app/home/ScienceCards';

export default function ScienceSection(): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-label">The Science</div>
        <h2 id="why-40-is-different" className="section-h2">
          Why 40 Is Different.
        </h2>
        <p className="section-sub" style={{ marginBottom: '4rem' }}>
          APEX isn&apos;t a modified general fitness program. Every protocol accounts for the
          endocrinology, musculoskeletal changes, and metabolic shifts that define male physiology
          after 40.
        </p>
        <ScienceCards />
      </div>
    </section>
  );
}
