import Link from 'next/link';

interface PaymentsNoticeProps {
  heading: string;
  children: React.ReactNode;
  href: string;
  linkLabel: string;
}

export default function PaymentsNotice({
  heading,
  children,
  href,
  linkLabel,
}: PaymentsNoticeProps): React.JSX.Element {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 640 }}>
        <div className="section-label">Payments</div>
        <h2 className="section-h2">{heading}</h2>
        <p className="section-sub">{children}</p>
        <Link
          href={href}
          className="btn-gold"
          style={{ marginTop: '2rem', display: 'inline-block' }}
        >
          {linkLabel}
        </Link>
      </div>
    </div>
  );
}
