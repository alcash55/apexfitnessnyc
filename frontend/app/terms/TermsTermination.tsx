import { sectionHeading } from '@/components/legalStyles';

export default function TermsTermination(): React.JSX.Element {
  return (
    <>
      <h3 id="termination" style={sectionHeading}>
        9. Termination
      </h3>
      <p>
        We may suspend or terminate access if you materially breach these Terms, behave abusively
        toward our staff or clients, or if continuing would be unsafe for you. Where we terminate
        for reasons other than your breach, we will refund the unused portion of your program.
      </p>

      <h3 id="disclaimers" style={sectionHeading}>
        10. Disclaimers and Limitation of Liability
      </h3>
      <p>
        The Service is provided &quot;as is.&quot; To the fullest extent permitted by law, we
        disclaim implied warranties of merchantability and fitness for a particular purpose.
      </p>
      <p>
        To the fullest extent permitted by law, our total liability arising out of the Service is
        limited to the amount you paid us in the twelve months preceding the claim.{' '}
        <strong style={{ color: 'var(--cream)' }}>
          Nothing in these Terms excludes or limits liability for death or personal injury caused by
          our negligence, for fraud, or for any other liability that cannot lawfully be excluded.
        </strong>
      </p>
    </>
  );
}
