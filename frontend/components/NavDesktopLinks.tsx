import Link from 'next/link';
import NavLogoutForm from './NavLogoutForm';

export default function NavDesktopLinks({
  isAuthenticated,
  isAdmin,
}: {
  isAuthenticated: boolean;
  isAdmin: boolean;
}): React.JSX.Element {
  return (
    <ul className="flex list-none gap-10 font-condensed text-[0.95rem] tracking-[0.1em] uppercase [&_a]:text-muted [&_a]:[transition:color_0.2s] [&_a:hover]:text-cream tablet-down:hidden">
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/apexway">The Apex Way</Link>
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
      {isAuthenticated ? (
        <>
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>
          {isAdmin && (
            <li>
              <Link href="/admin">Admin</Link>
            </li>
          )}
          <li>
            <NavLogoutForm className="[font-family:inherit] [font-size:inherit] [font-weight:inherit] [font-style:inherit] [font-variant:inherit] [font-stretch:inherit] [line-height:inherit] text-muted [background:none] [border:none] p-0 cursor-pointer [transition:color_0.2s] [&:hover]:text-cream" />
          </li>
        </>
      ) : (
        <li>
          <Link href="/login">Login</Link>
        </li>
      )}
    </ul>
  );
}
