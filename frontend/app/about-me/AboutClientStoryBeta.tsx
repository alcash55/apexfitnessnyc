export default function AboutClientStoryBeta(): React.JSX.Element {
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
        Client Beta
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
        &ldquo;I have always been a taller individual so it is hard for me to understand how to
        perform complex movements in the right way. Apex has helped me learn how to train the right
        way for someone my size and I love the way my body looks.&rdquo;
      </p>
    </div>
  );
}
