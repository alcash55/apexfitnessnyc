import { Button } from '@/components/ui/button';

/** POSTs to the logout route and redirects — see app/api/auth/logout/route.ts
 * for why this goes through a server route instead of the browser client's
 * own signOut(). A plain HTML form works whether or not JS has hydrated. */
export default function NavLogoutForm({
  className,
  onSubmit,
}: {
  className?: string;
  onSubmit?: () => void;
}): React.JSX.Element {
  return (
    <form action="/api/auth/logout" method="post" onSubmit={onSubmit}>
      <Button variant="unstyled" type="submit" className={className}>
        Logout
      </Button>
    </form>
  );
}
