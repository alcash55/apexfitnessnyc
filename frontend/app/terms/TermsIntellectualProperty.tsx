import { sectionHeading } from '@/components/legalStyles';

export default function TermsIntellectualProperty(): React.JSX.Element {
  return (
    <>
      <h3 id="intellectual-property" style={sectionHeading}>
        7. Intellectual Property
      </h3>
      <p>
        All program materials, training protocols, written content, and media on this site are owned
        by APEX. When you purchase a program you receive a personal, non-transferable license to use
        those materials for your own training. You may not resell, redistribute, publish, or share
        them, or use them to coach others commercially.
      </p>

      <h3 id="acceptable-use" style={sectionHeading}>
        8. Acceptable Use
      </h3>
      <p>
        Do not misuse the site: no attempting to breach security or access other users&apos; data,
        no scraping or automated data collection, no interfering with the Service&apos;s operation,
        and no unlawful, harassing, or abusive conduct toward staff or other clients.
      </p>
    </>
  );
}
