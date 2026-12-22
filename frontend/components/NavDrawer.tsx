import { Button } from '@/components/ui/button';
import { SheetContent, SheetTitle } from '@/components/ui/sheet';
import { X } from 'lucide-react';
import Link from 'next/link';
import NavDrawerLinks from './NavDrawerLinks';

interface NavDrawerProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  onClose: () => void;
}

/** Full-screen mobile navigation drawer. */
export default function NavDrawer({
  isAuthenticated,
  isAdmin,
  onClose,
}: NavDrawerProps): React.JSX.Element {
  return (
    <SheetContent
      unstyled
      className="fixed inset-0 bg-black z-[99] flex flex-col items-center justify-center gap-0"
      showCloseButton={false}
      aria-describedby={undefined}
      onOpenAutoFocus={(event) => event.preventDefault()}
      onInteractOutside={(event) => event.preventDefault()}
    >
      <SheetTitle unstyled className="sr-only">
        Navigation
      </SheetTitle>
      <Button
        variant="unstyled"
        className="absolute top-5 right-gutter [background:none] [border:none] text-cream cursor-pointer p-2 flex items-center justify-center opacity-[0.7] [transition:opacity_0.2s] [&:hover]:opacity-[1]"
        onClick={() => onClose()}
        aria-label="Close navigation"
      >
        <X size={28} strokeWidth={1.5} aria-hidden="true" />
      </Button>
      <NavDrawerLinks isAuthenticated={isAuthenticated} isAdmin={isAdmin} onNavigate={onClose} />
      <Button asChild variant="unstyled">
        <Link
          className="font-condensed font-bold tracking-button uppercase text-[1rem] py-4 px-12 bg-gold text-black [border:none] [transition:opacity_0.2s] [&:hover]:opacity-[0.88]"
          href="/programs"
          onClick={() => onClose()}
        >
          Start Now
        </Link>
      </Button>
    </SheetContent>
  );
}
