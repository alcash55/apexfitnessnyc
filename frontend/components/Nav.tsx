'use client';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import NavDesktopLinks from './NavDesktopLinks';
import NavDrawer from './NavDrawer';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

type NavProps = {
  isAuthenticated: boolean;
  isAdmin: boolean;
};

export default function Nav({ isAuthenticated, isAdmin }: NavProps): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen} modal={false}>
      <nav
        id="nav"
        className="fixed top-0 left-0 right-0 h-nav flex items-center justify-between py-0 px-gutter [background:rgba(5,_8,_16,_0.92)] [backdrop-filter:blur(12px)] [border-bottom:1px_solid_var(--border)] z-[100]"
      >
        <Link className="nav-logo" href="/">
          APE<span style={{ color: 'var(--cream)' }}>X</span>
        </Link>
        <NavDesktopLinks isAuthenticated={isAuthenticated} isAdmin={isAdmin} />
        <div className="flex items-center gap-4">
          <Button asChild variant="unstyled">
            <Link
              className={`font-condensed font-bold tracking-[0.1em] uppercase text-[0.85rem] py-[0.6rem] px-[1.4rem] rounded-[3px] [transition:all_0.2s] [border:none] bg-gold text-black [&:hover]:opacity-[0.88]`}
              href="/programs"
            >
              Start Now
            </Link>
          </Button>
          <Button
            variant="unstyled"
            className="text-cream hidden flex-col gap-[5px] cursor-pointer p-[4px] [background:none] [border:none] tablet-down:text-cream tablet-down:flex"
            id="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      {/* ── Full-screen drawer ── */}
      {open && (
        <NavDrawer
          isAuthenticated={isAuthenticated}
          isAdmin={isAdmin}
          onClose={() => setOpen(false)}
        />
      )}
    </Sheet>
  );
}
