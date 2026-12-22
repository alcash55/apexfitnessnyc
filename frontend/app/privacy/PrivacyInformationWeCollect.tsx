import { sectionHeading, listStyle } from '@/components/legalStyles';

export default function PrivacyInformationWeCollect(): React.JSX.Element {
  return (
    <>
      <h3 id="information-we-collect" style={sectionHeading}>
        1. Information We Collect
      </h3>
      <p>
        <strong style={{ color: 'var(--cream)' }}>Contact information.</strong> When you submit our
        contact form, we collect your first name, last name, phone number, and email address so a
        coach can respond to your inquiry.
      </p>
      <p>
        <strong style={{ color: 'var(--cream)' }}>Health and fitness information.</strong> If you
        become a client and use the member dashboard, we may collect information you choose to
        provide such as workout logs, body composition or biometric measurements, training history,
        fitness goals, and other health-related information you share with your coach. We collect
        this category of information only after you affirmatively opt in, and you may decline to
        provide it without affecting your ability to inquire about our services.
      </p>
      <p>
        <strong style={{ color: 'var(--cream)' }}>Technical information.</strong> Our servers
        automatically log standard technical data (such as IP address, browser type, and request
        timestamps) for security and debugging purposes. We do not currently use advertising
        cookies, analytics trackers, or third-party tracking pixels on this site. If that changes,
        we will update this policy.
      </p>

      <h3 id="how-we-use-your-information" style={sectionHeading}>
        2. How We Use Your Information
      </h3>
      <ul style={listStyle}>
        <li>To respond to inquiries submitted through our contact form</li>
        <li>To deliver, personalize, and improve coaching and training services</li>
        <li>To communicate with you about your account, sessions, or program</li>
        <li>To maintain the security and integrity of our systems</li>
        <li>To comply with legal obligations</li>
      </ul>
      <p>We do not use your health information for advertising and will never sell it.</p>

      <h3 id="consent-for-health-information" style={sectionHeading}>
        3. Consent for Health Information
      </h3>
      <p>
        Before we collect any health or fitness data beyond basic contact information, we will ask
        for your explicit, opt-in consent and explain how that specific data will be used. You may
        withdraw consent at any time by contacting us, after which we will stop collecting new
        health data from you and delete what we are not legally required to retain.
      </p>
    </>
  );
}
