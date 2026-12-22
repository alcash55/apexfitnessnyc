export default function AboutClientStoryAlpha(): React.JSX.Element {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        border: '1px solid rgba(200, 168, 75, 0.2)',
        padding: '2rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-condensed)',
          fontSize: '0.75rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '1.25rem',
        }}
      >
        Client Alpha
      </div>
      <p
        style={{
          color: 'var(--text)',
          lineHeight: 1.85,
          fontSize: '1.05rem',
          fontStyle: 'italic',
          marginBottom: '1.25rem',
        }}
      >
        &ldquo;I have been training with Apex for the last 3 years and I have never felt better
        about my body. My shoulder and joint pain has gone away and I look and feel 20 years
        younger.&rdquo;
      </p>
    </div>
  );
}
