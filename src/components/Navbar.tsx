import { useEffect, useState } from 'react';
import { Check, MapPin, Menu, Share2, X } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { shareInvitation } from '../lib/share';
import { getVenueDirectionsUrl } from '../lib/venue';
import { LotusMark } from './LotusMark';

interface NavLinkItem {
  label: string;
  href: string;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const directionsHref = getVenueDirectionsUrl();

  const navLinks: NavLinkItem[] = [
    ...(weddingConfig.story.enabled ? [{ label: 'Our Story', href: '#story' }] : []),
    { label: 'Events', href: '#events' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Venue', href: '#venue' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleQuickShare = async () => {
    const outcome = await shareInvitation();
    if (outcome === 'copied' || outcome === 'shared') {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-gold/25 bg-ivory/95 shadow-[0_4px_24px_-12px_rgba(73,59,50,0.12)] backdrop-blur-md'
          : 'bg-gradient-to-b from-ivory/85 via-ivory/45 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:h-20 lg:px-10"
      >
        <a
          href="#hero"
          onClick={handleNavClick}
          className="group inline-flex min-w-0 items-center gap-1.5 text-wine transition-opacity hover:opacity-85 sm:gap-2.5"
        >
          <LotusMark className="h-5 w-5 shrink-0 text-gold-muted transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7" />
          <span className="whitespace-nowrap font-serif text-[0.98rem] font-medium tracking-wide sm:text-xl">
            {weddingConfig.couple.groomName}{' '}
            <span className="italic text-gold-muted">&amp;</span>{' '}
            {weddingConfig.couple.brideName}
          </span>
        </a>

        {/* Desktop links & actions */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          <ul className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium tracking-wide text-body/85 transition-colors hover:text-wine"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            {directionsHref && (
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-wine/85 bg-wine px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition-all hover:bg-wine-dark focus-visible:ring-2 focus-visible:ring-gold lg:px-5"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleQuickShare}
              aria-label={shareCopied ? 'Invitation link copied' : 'Share invitation'}
              title={shareCopied ? 'Link copied' : 'Share invitation'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-ivory/85 text-wine transition-colors hover:bg-beige/65"
            >
              {shareCopied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile quick Directions button + menu toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:hidden">
          {directionsHref && (
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full bg-wine px-2.5 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-ivory shadow-xs transition-colors hover:bg-wine-dark sm:min-h-[38px] sm:gap-1.5 sm:px-3 sm:text-[0.65rem] sm:tracking-[0.14em]"
            >
              <MapPin className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>Directions</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-ivory/80 text-wine transition-colors hover:bg-beige/60 sm:h-10 sm:w-10"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" /> : <Menu className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-gold/20 bg-ivory/98 px-6 pb-6 pt-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-body transition-colors hover:bg-beige/55 hover:text-wine"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2.5 border-t border-gold/20 pt-4">
            {directionsHref && (
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-wine px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine-dark"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleQuickShare}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-ivory px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-wine transition-colors hover:bg-beige/60"
            >
              {shareCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share Invite</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
