import { sectionHeading } from '@/components/legalStyles';

export default function PrivacyChanges(): React.JSX.Element {
  return (
    <>
      <h3 id="changes" style={sectionHeading}>
        10. Changes to This Policy
      </h3>
      <p>
        We may update this Privacy Policy from time to time. Material changes will be reflected by
        updating the &quot;Last updated&quot; date above, and where required by law, we will provide
        additional notice or seek renewed consent.
      </p>

      <h3 id="contact-us" style={sectionHeading}>
        11. Contact Us
      </h3>
      <p>
        For questions about this Privacy Policy or to exercise your privacy rights, contact us at{' '}
        <a href="mailto:privacy@apexhumanperformance.com">privacy@apexhumanperformance.com</a> or
        through our <a href="/contact">contact page</a>.
      </p>
    </>
  );
}
