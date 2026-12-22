interface LegalPageShellProps {
  heading: string;
  headingId: string;
  updated: string;
  children: React.ReactNode;
}

export default function LegalPageShell({
  heading,
  headingId,
  updated,
  children,
}: LegalPageShellProps): React.JSX.Element {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 760 }}>
        <div className="section-label">Legal</div>
        <h2 id={headingId} className="section-h2">
          {heading}
        </h2>
        <p className="section-sub" style={{ maxWidth: 760 }}>
          Last updated: {updated}
        </p>

        <div
          style={{ marginTop: '3rem', color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8 }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
