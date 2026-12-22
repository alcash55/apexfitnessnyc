import Link from 'next/link';
import NavLogoutForm from './NavLogoutForm';

interface NavDrawerLinksProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  onNavigate: () => void;
}

function DrawerLink({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: () => void;
  children: string;
}): React.JSX.Element {
  return (
    <li>
      <Link href={href} onClick={() => onNavigate()}>
        {children}
      </Link>
    </li>
  );
}

export default function NavDrawerLinks({
  isAuthenticated,
  isAdmin,
  onNavigate,
}: NavDrawerLinksProps): React.JSX.Element {
  return (
    <ul className="list-none flex flex-col items-center gap-1 mb-12 [&_li_a]:block [&_li_a]:font-display [&_li_a]:text-[clamp(2.5rem,_10vw,_4rem)] [&_li_a]:tracking-logo [&_li_a]:text-cream [&_li_a]:py-[0.4rem] [&_li_a]:px-8 [&_li_a]:[transition:color_0.2s] [&_li_a:hover]:text-gold">
      <DrawerLink href="/" onNavigate={onNavigate}>
        Home
      </DrawerLink>
      <DrawerLink href="/about-me" onNavigate={onNavigate}>
        About Me
      </DrawerLink>
      <DrawerLink href="/training" onNavigate={onNavigate}>
        Training
      </DrawerLink>
      <DrawerLink href="/programs" onNavigate={onNavigate}>
        Programs
      </DrawerLink>
      <DrawerLink href="/contact" onNavigate={onNavigate}>
        Contact
      </DrawerLink>
      {isAuthenticated ? (
        <>
          <DrawerLink href="/dashboard" onNavigate={onNavigate}>
            Dashboard
          </DrawerLink>
          {isAdmin && (
            <DrawerLink href="/admin" onNavigate={onNavigate}>
              Admin
            </DrawerLink>
          )}
          <li>
            <NavLogoutForm
              className="block font-display text-[clamp(2.5rem,_10vw,_4rem)] [font-weight:inherit] [font-style:inherit] [font-variant:inherit] [font-stretch:inherit] [line-height:inherit] tracking-logo text-cream py-[0.4rem] px-8 [background:none] [border:none] cursor-pointer [transition:color_0.2s] [&:hover]:text-gold"
              onSubmit={() => onNavigate()}
            />
          </li>
        </>
      ) : (
        <DrawerLink href="/login" onNavigate={onNavigate}>
          Login
        </DrawerLink>
      )}
    </ul>
  );
}
