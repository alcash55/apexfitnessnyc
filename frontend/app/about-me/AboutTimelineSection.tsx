import AboutTimelineEntries from '@/app/about-me/AboutTimelineEntries';

export default function AboutTimelineSection(): React.JSX.Element {
  return (
    <section className="section" style={{ background: 'var(--charcoal)' }}>
      <div className="section-inner">
        <div className="section-label">Founder Timeline</div>
        <h2 id="founder-timeline" className="section-h2">
          How The System Took Shape.
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          The coaching model came first. The software layer came later. Both came from the same
          frustration: older men were doing serious work with tools that were not built for them.
        </p>
        <AboutTimelineEntries />
      </div>
    </section>
  );
}
