export default function FieldError({ text }: { text: string }): React.JSX.Element {
  return (
    <span
      style={{
        color: 'var(--color-error)',
        fontSize: '0.8rem',
        marginTop: '0.4rem',
        display: 'block',
      }}
    >
      {text}
    </span>
  );
}
