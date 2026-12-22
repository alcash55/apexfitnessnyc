import Link from 'next/link';
import FooterColumn from './FooterColumn';

export default function FooterLinkColumns(): React.JSX.Element {
  return (
    <>
      <FooterColumn heading="Site Map">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about-me">About Me</Link>
        </li>
        <li>
          <Link href="/training">Training</Link>
        </li>
        <li>
          <Link href="/programs">Programs</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </FooterColumn>

      <FooterColumn heading="Programs">
        <li>
          <Link href="/training">1-on-1 Private Training</Link>
        </li>
        <li>
          <Link href="/training">Online Coaching</Link>
        </li>
        <li>
          <Link href="/programs">View Programs</Link>
        </li>
      </FooterColumn>

      <FooterColumn heading="Contact">
        <li>New York City, NY</li>
        <li>
          <Link href="/contact">Send a Message</Link>
        </li>
        <li>
          <a
            href="https://www.instagram.com/apex.fitnessnyc"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </li>
      </FooterColumn>
    </>
  );
}
