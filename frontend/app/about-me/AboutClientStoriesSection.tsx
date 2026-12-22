import AboutClientStoryList from '@/app/about-me/AboutClientStoryList';
export default function AboutClientStoriesSection(): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-label">Client Stories</div>
        <h2 id="results" className="section-h2">
          Real Results From Real Men.
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          The proof is in the people. Here is what two of our clients have to say about their
          experience with the APEX system.
        </p>
        <AboutClientStoryList />
      </div>
    </section>
  );
}
