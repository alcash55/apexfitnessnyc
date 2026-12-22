import { pageMetadata } from '@/lib/metadata';
import LegalPageShell from '@/components/LegalPageShell';
import TermsHealthNotice from './TermsHealthNotice';
import TermsEligibility from './TermsEligibility';
import TermsRefunds from './TermsRefunds';
import TermsIntellectualProperty from './TermsIntellectualProperty';
import TermsTermination from './TermsTermination';
import TermsGoverningLaw from './TermsGoverningLaw';

export const metadata = pageMetadata({
  title: 'Terms of Service | ApexFitnessNYC',
  description:
    'The terms governing use of the APEX Human Performance website and coaching services.',
  path: '/terms',
});

const updated = 'August 17, 2026';

export default function TermsPage(): React.JSX.Element {
  return (
    <LegalPageShell heading="Terms of Service" headingId="terms-of-service" updated={updated}>
      <p>
        These Terms govern your use of this website and any coaching, training, or nutrition
        services you purchase through it (the &quot;Service&quot;), operated by Apex Fitness
        (&quot;APEX,&quot; &quot;we,&quot; &quot;us&quot;). By using the site or purchasing a
        program, you agree to these Terms.
      </p>
      <TermsHealthNotice />
      <TermsEligibility />
      <TermsRefunds />
      <TermsIntellectualProperty />
      <TermsTermination />
      <TermsGoverningLaw />
    </LegalPageShell>
  );
}
