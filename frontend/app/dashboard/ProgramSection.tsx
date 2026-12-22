import Link from 'next/link';
import { cardStyle } from './dashboardStyles';
import EmptyState from './EmptyState';
import SectionHeading from './SectionHeading';

export default function ProgramSection({
  offeringName,
  hasOffering,
}: {
  offeringName: string | null;
  hasOffering: boolean;
}): React.JSX.Element {
  return (
    <section style={{ marginTop: '3rem' }}>
      <SectionHeading label="Program" title="Current Offering" />
      <div style={cardStyle}>
        {offeringName ? (
          <p style={{ color: 'var(--cream)', fontSize: '1.1rem' }}>{offeringName}</p>
        ) : (
          <EmptyState text="No active offering on file yet. Contact your trainer to get enrolled." />
        )}
        {/* Same rule as lib/libraryAccess.ts: an active program unlocks the library. */}
        {hasOffering && (
          <div style={{ marginTop: '1.5rem' }}>
            <Link href="/library" className="btn-gold">
              Open Exercise Library
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
