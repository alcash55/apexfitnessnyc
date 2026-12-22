import { sectionHeading, listStyle } from '@/components/legalStyles';

export default function PrivacyHowWeShareInformation(): React.JSX.Element {
  return (
    <>
      <h3 id="how-we-share-information" style={sectionHeading}>
        4. How We Share Information
      </h3>
      <p>We do not sell personal information. We share information only with:</p>
      <ul style={listStyle}>
        <li>
          Service providers who host our infrastructure and database (currently Supabase) and our
          website (currently Vercel), strictly to operate the Service on our behalf
        </li>
        <li>
          Our payment processor (currently Stripe), which collects and processes your payment
          details directly. APEX never receives or stores your full card number. Stripe handles that
          information under its own privacy policy, available at{' '}
          <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
            stripe.com/privacy
          </a>
        </li>
        <li>Law enforcement or regulators when required by valid legal process</li>
        <li>
          A successor entity in the event of a merger, acquisition, or sale of assets, subject to
          the same protections described in this policy
        </li>
      </ul>

      <h3 id="data-security" style={sectionHeading}>
        5. Data Security
      </h3>
      <p>
        We use industry-standard safeguards to protect your information, including encrypted
        transmission (HTTPS), restricted database access controls, and rate-limiting to prevent
        abuse of our systems. No method of transmission or storage is 100% secure, and we cannot
        guarantee absolute security.
      </p>

      <h3 id="data-retention" style={sectionHeading}>
        6. Data Retention
      </h3>
      <p>
        We retain personal information only as long as necessary to provide the Service, respond to
        your inquiry, or comply with legal obligations. You may request deletion of your information
        at any time as described in <a href="#your-rights">Section 8</a>.
      </p>
    </>
  );
}
