import Link from 'next/link';
import { sectionHeading, listStyle } from '@/components/legalStyles';

export default function TermsRefunds(): React.JSX.Element {
  return (
    <>
      <h3 id="refunds" style={sectionHeading}>
        5. Refunds and Cancellation
      </h3>
      <p>
        Refund requests are handled case by case. Contact us through our{' '}
        <Link href="/contact">contact page</Link> to discuss a specific purchase.
      </p>

      <h3 id="your-responsibilities" style={sectionHeading}>
        6. Your Responsibilities
      </h3>
      <ul style={listStyle}>
        <li>Provide accurate information at intake, including relevant health information</li>
        <li>Follow the program as prescribed, and tell your coach when you cannot</li>
        <li>Use good judgment and stop if something hurts</li>
        <li>Keep any account credentials confidential</li>
      </ul>
    </>
  );
}
