import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function UnlinkedNotice({ message }: { message: string }): React.JSX.Element {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 700 }}>
        <div className="section-label">Members</div>
        <h2 id="dashboard" className="section-h2">
          Member Portal
        </h2>
        <p className="section-sub">{message}</p>
        <div style={{ marginTop: '2rem' }}>
          <Link className="btn-gold" href="/contact">
            Contact Us{' '}
            <ArrowRight size={16} className="inline-block align-middle" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
