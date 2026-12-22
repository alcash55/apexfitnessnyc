import Link from 'next/link';
import { sectionHeading } from '@/components/legalStyles';

export default function TermsGoverningLaw(): React.JSX.Element {
  return (
    <>
      <h3 id="governing-law" style={sectionHeading}>
        11. Governing Law
      </h3>
      <p>
        These Terms are governed by the laws of the State of New York, without regard to conflict of
        law principles. Disputes will be brought in the state or federal courts located in New York
        County, New York. This does not affect any right you have to bring a claim in your local
        small claims court, or any mandatory consumer protection rights in your state of residence.
      </p>

      <h3 id="changes" style={sectionHeading}>
        12. Changes to These Terms
      </h3>
      <p>
        We may update these Terms. Material changes will be reflected in the &quot;Last
        updated&quot; date above. Changes do not apply retroactively to programs already purchased.
      </p>

      <h3 id="contact" style={sectionHeading}>
        13. Contact
      </h3>
      <p>
        Questions about these Terms? Reach us through our <Link href="/contact">contact page</Link>.
        See also our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </>
  );
}
