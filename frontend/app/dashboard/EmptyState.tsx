export default function EmptyState({ text }: { text: string }): React.JSX.Element {
  return <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{text}</p>;
}
