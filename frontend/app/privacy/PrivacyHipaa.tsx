import { sectionHeading, listStyle } from '@/components/legalStyles';

export default function PrivacyHipaa(): React.JSX.Element {
  return (
    <>
      <h3 id="hipaa" style={sectionHeading}>
        7. Not a HIPAA-Covered Entity
      </h3>
      <p>
        APEX is a personal training and coaching business, not a healthcare provider, health plan,
        or healthcare clearinghouse, and is generally not subject to HIPAA. We nonetheless apply
        safeguards modeled on those standards to protect any health-related information you share
        with us.
      </p>

      <h3 id="your-rights" style={sectionHeading}>
        8. Your Rights and Choices
      </h3>
      <p>Regardless of where you live, you may contact us to:</p>
      <ul style={listStyle}>
        <li>Request access to the personal information we hold about you</li>
        <li>Request correction of inaccurate information</li>
        <li>Request deletion of your personal information</li>
        <li>Withdraw consent for the collection of health-related information</li>
      </ul>
      <p style={{ marginTop: '1.5rem' }}>
        <strong style={{ color: 'var(--cream)' }}>California residents (CCPA/CPRA).</strong> You
        have the right to know what personal information we collect, to request deletion or
        correction, to opt out of the sale or sharing of personal information (we do not sell or
        share your information), and to limit the use of sensitive personal information. We will not
        discriminate against you for exercising these rights.
      </p>
      <p>
        <strong style={{ color: 'var(--cream)' }}>
          Consumer health data rights (Washington, Nevada, Connecticut, and similar state laws).
        </strong>{' '}
        Where applicable, you have the right to confirm whether we collect consumer health data
        about you, to access it, to withdraw consent, and to request its deletion. We do not use
        geofencing around healthcare facilities, and we do not sell consumer health data.
      </p>
      <p>
        To exercise any of these rights, contact us using the information in{' '}
        <a href="#contact-us">Section 11</a>.
      </p>
    </>
  );
}
