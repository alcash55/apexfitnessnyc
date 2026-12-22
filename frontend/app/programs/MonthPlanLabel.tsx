export default function MonthPlanLabel({ i }: { i: number }): React.JSX.Element {
  return (
    <div
      style={{
        fontFamily: 'var(--font-condensed)',
        fontSize: '0.75rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--gold)',
        marginBottom: '0.5rem',
      }}
    >
      Month {i + 1}
    </div>
  );
}
