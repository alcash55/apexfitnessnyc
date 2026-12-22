import Link from 'next/link';

export default function FooterLegalBar(): React.JSX.Element {
  return (
    <div className="max-w-content my-0 mx-auto flex justify-between items-center pt-8 [border-top:1px_solid_rgba(255,_255,_255,_0.05)] text-[0.75rem] text-muted font-condensed tracking-[0.05em] mobile-down:flex-col mobile-down:gap-3 mobile-down:text-center">
      <p>© 2026 APEX Human Performance. All rights reserved. New York City.</p>
      <div className="flex gap-6 [&_a:hover]:text-cream">
        <Link href="/contact">Contact</Link>
        <Link href="/programs">Get Started</Link>
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
    </div>
  );
}
