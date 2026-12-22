export default function HeroHeadline(): React.JSX.Element {
  return (
    <h1
      id="hero"
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(4rem, 10vw, 9rem)',
        lineHeight: 0.9,
        color: 'var(--cream)',
        letterSpacing: '0.02em',
        marginBottom: '2rem',
      }}
    >
      YOU ARE
      <br />
      NOT DONE
      <br />
      YET.
    </h1>
  );
}
