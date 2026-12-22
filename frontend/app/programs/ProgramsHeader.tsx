export default function ProgramsHeader(): React.JSX.Element {
  return (
    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
      <div className="section-label" style={{ justifyContent: 'center' }}>
        The Program
      </div>
      <h2 id="pricing" className="section-h2" style={{ margin: '0.5rem 0' }}>
        Three Months. One Protocol.
      </h2>
      <p className="section-sub" style={{ margin: '0 auto', maxWidth: 600 }}>
        Here&apos;s what each phase of the program covers. Reach out to get started, or sign in if
        you&apos;re already a member.
      </p>
    </div>
  );
}
