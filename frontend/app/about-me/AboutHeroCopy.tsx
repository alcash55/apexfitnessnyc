export default function AboutHeroCopy(): React.JSX.Element {
  return (
    <div>
      <div className="section-label">About Me</div>
      <h1
        id="hero"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
          lineHeight: 0.92,
          letterSpacing: '0.03em',
          color: 'var(--cream)',
          marginBottom: '1.5rem',
        }}
      >
        I BUILT APEX
        <br />
        FOR MEN THE
        <br />
        INDUSTRY IGNORED.
      </h1>
      <p style={{ color: 'var(--text)', fontSize: '1rem', lineHeight: 1.8, maxWidth: 620 }}>
        My name is Derek, and I am the founder of Apex Fitness. I graduated from the University of
        Michigan Kinesiology school and have been a personal trainer for 5 years. My clients&rsquo;
        success of gaining 30 lbs of combined muscle is what inspired me to create this platform,
        and help guys past 40 reclaim the body and health they once had.
      </p>
      {/* <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <a className="btn-gold" href="/programs">
                Start Your Protocol
              </a>
              <a className="btn-outline" href="/about">
                {/* View Original About Page 
              </a>
            </div> */}
    </div>
  );
}
