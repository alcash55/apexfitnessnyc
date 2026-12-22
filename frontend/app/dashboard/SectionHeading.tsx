export default function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}): React.JSX.Element {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div className="section-label">{label}</div>
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.75rem',
          color: 'var(--cream)',
          letterSpacing: '0.03em',
        }}
      >
        {title}
      </h3>
    </div>
  );
}
