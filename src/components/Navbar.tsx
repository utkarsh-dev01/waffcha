import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { NAV_LINKS, WAFFCHA_IMAGES } from '../data/waffchaData';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activeSection: string;
  orderCount: number;
  onOpenOrderDrawer: () => void;
}

export function Navbar({
  activeSection,
  orderCount,
  onOpenOrderDrawer,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b-2 border-charcoal">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="flex items-center gap-gutter-sm shrink-0 group"
          aria-label="Waffcha Home"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden bg-surface p-0.5 flex items-center justify-center group-hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change shrink-0">
            <SafeImage
              src={WAFFCHA_IMAGES.logo}
              alt="Official Waffcha logo"
              fallbackLabel="Waffcha"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-label text-label-sm uppercase tracking-widest text-charcoal/70 whitespace-nowrap">
              {SITE_CONFIG.location.cityLine.replace(', Bihar', '')}
            </span>
            <span className="font-editorial italic text-body-md text-cta-teal whitespace-nowrap">
              100% Vegetarian Café
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-cta-teal underline decoration-2 underline-offset-4'
                    : 'text-charcoal hover:text-cta-teal'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenOrderDrawer}
            className="inline-flex items-center justify-center gap-2 px-gutter-lg py-gutter-sm md:py-gutter-md rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[3px_3px_0_#151515] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg uppercase tracking-wider tabular-nums">
              {orderCount > 0 ? `Order Now (${orderCount})` : 'Order Now'}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-panel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-yellow text-charcoal border-2 border-charcoal shadow-[2px_2px_0_#151515] shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu-panel"
          className="lg:hidden bg-cream border-t-2 border-charcoal px-gutter-lg py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-headline text-headline-md transition-colors duration-state-change ${
                    isActive
                      ? 'text-cta-teal'
                      : 'text-charcoal hover:text-cta-teal'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
