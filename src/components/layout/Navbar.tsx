import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { StudioButton } from '../ui/StudioButton';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#08090B]/95'
          : 'bg-gradient-to-b from-[#08090B]/80 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="container-studio flex h-[var(--nav-height)] items-center justify-between"
      >
        <a
          href="#experience"
          className="font-display text-lg font-bold tracking-[0.24em] text-[#f4f4f2] uppercase"
        >
          {BUSINESS_CONFIG.wordmark}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-tech text-[11px] tracking-[0.16em] text-[#92979f] uppercase transition-colors hover:text-[#f4f4f2]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <StudioButton
            href="#booking"
            variant="accent"
            wrapperClassName="hidden sm:inline-grid"
            className="min-h-[40px] px-4 font-mono-tech text-[11px] tracking-[0.15em] text-[#f4f4f2] uppercase"
          >
            Book a Session
          </StudioButton>

          <StudioButton
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            wrapperClassName="lg:hidden"
            className="h-11 w-11 text-[#f4f4f2]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </StudioButton>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#08090B]/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center border-b border-white/6 font-mono-tech text-xs tracking-[0.18em] text-[#f4f4f2] uppercase"
              >
                {link.label}
              </a>
            ))}
            <StudioButton
              href="#booking"
              variant="accent"
              onClick={() => setMobileOpen(false)}
              wrapperClassName="mt-4 w-full"
              className="min-h-[48px] w-full font-mono-tech text-xs tracking-[0.18em] text-[#f4f4f2] uppercase"
            >
              Book a Session
            </StudioButton>
          </div>
        </div>
      )}
    </header>
  );
}
