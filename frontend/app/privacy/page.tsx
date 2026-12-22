import { pageMetadata } from '@/lib/metadata';
import LegalPageShell from '@/components/LegalPageShell';
import PrivacyInformationWeCollect from './PrivacyInformationWeCollect';
import PrivacyHowWeShareInformation from './PrivacyHowWeShareInformation';
import PrivacyHipaa from './PrivacyHipaa';
import PrivacyChildrensPrivacy from './PrivacyChildrensPrivacy';
import PrivacyChanges from './PrivacyChanges';

export const metadata = pageMetadata({
  title: 'Privacy Policy | ApexFitnessNYC',
  description:
    'Learn how APEX collects, uses, and protects your personal information and how to exercise your privacy rights.',
  path: '/privacy',
});
const updated = 'June 23, 2026';

export default function PrivacyPage(): React.JSX.Element {
  return (
    <LegalPageShell heading="Privacy Policy" headingId="privacy-policy" updated={updated}>
      <p>
        APEX Fitness (&quot;APEX,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates
        this website and the coaching services offered through it (the &quot;Service&quot;). This
        Privacy Policy explains what personal information we collect, how we use and protect it, and
        the choices and rights available to you. By using the Service, you agree to the practices
        described here.
      </p>
      <PrivacyInformationWeCollect />
      <PrivacyHowWeShareInformation />
      <PrivacyHipaa />
      <PrivacyChildrensPrivacy />
      <PrivacyChanges />
    </LegalPageShell>
  );
}
