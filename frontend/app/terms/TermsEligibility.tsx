import { sectionHeading, listStyle } from '@/components/legalStyles';

export default function TermsEligibility(): React.JSX.Element {
  return (
    <>
      <h3 id="eligibility" style={sectionHeading}>
        3. Eligibility
      </h3>
      <p>
        You must be at least 18 years old and able to enter a binding contract to purchase the
        Service.
      </p>

      <h3 id="purchases" style={sectionHeading}>
        4. Purchases and Payment
      </h3>
      <ul style={listStyle}>
        <li>
          All prices are in U.S. dollars and are charged as a single one-time payment unless
          expressly described otherwise at checkout.
        </li>
        <li>
          Payments are processed by Stripe. By purchasing, you also agree to Stripe&apos;s terms. We
          do not receive or store your full card details.
        </li>
        <li>Program access begins once payment clears and you have completed intake.</li>
        <li>
          We may change prices at any time, but a change never affects a program you have already
          purchased.
        </li>
      </ul>
    </>
  );
}
